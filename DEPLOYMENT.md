# Panduan Docker & CI/CD (`portofolio.jauzi.my.id`)

Mengikuti **Technical Specification: Docker & CI/CD Deployment Architecture v1.0** (Docker + Docker Compose + GitHub Actions + GHCR + Tailscale SSH + Traefik v3 + Cloudflare).

## Ringkasan Konfigurasi Project

| Item | Nilai |
| --- | --- |
| Domain publik | `https://portofolio.jauzi.my.id` |
| Image GHCR | `ghcr.io/jauzi-anything/portofolio-kesayangan` (`latest` & `sha-<commit>`) |
| Platform image | `linux/amd64` |
| Container name | `portofolio-web` |
| Internal port | `3000` (tidak dipublikasikan ke host) |
| External Docker network | `proxy_net` |
| Traefik router & service | `portofolio` (`entrypoints=websecure`, `certresolver=cloudflare`) |
| Healthcheck | `GET /api/health` |
| VPS directory (disarankan) | `/opt/portofolio` (diatur lewat variable `VPS_APP_DIR`) |
| Database | PostgreSQL eksternal (misal Neon) + auto `prisma migrate deploy` saat container start |

---

## 1. Menjalankan di Lokal dengan Docker

Gunakan [docker-compose.local.yml](docker-compose.local.yml) agar tidak memerlukan network `proxy_net` atau Traefik di mesin lokal:

```bash
cp .env.example .env
docker compose -f docker-compose.local.yml up --build
```

Aplikasi berjalan di `http://localhost:3000` dan healthcheck di `http://localhost:3000/api/health`.

---

## 2. Konfigurasi GitHub Repository

Buka **Settings → Secrets and variables → Actions**.

### Secrets

| Name | Keterangan |
| --- | --- |
| `TS_OAUTH_CLIENT_ID` | Tailscale OAuth client ID (dengan izin `tag:ci`) |
| `TS_OAUTH_SECRET` | Tailscale OAuth client secret |
| `VPS_HOST` | IP Tailscale atau MagicDNS hostname VPS (`tag:server`) |
| `VPS_USER` | User OS deployment di VPS (umumnya `deploy`) |

> Tidak diperlukan SSH private key (`VPS_SSH_KEY`) karena autentikasi menggunakan **Tailscale SSH** (`tag:ci` → `tag:server`, user `deploy`).

### Variables

| Name | Contoh Nilai |
| --- | --- |
| `ENABLE_AUTO_DEPLOY` | `true` |
| `VPS_APP_DIR` | `/opt/portofolio` |

---

## 3. Persiapan VPS & DNS (Sekali Saja)

1. **Cloudflare DNS**: pastikan record `portofolio.jauzi.my.id` mengarah ke VPS (dan DNS-01 ACME Traefik aktif dengan resolver `cloudflare`).
2. **Direktori deploy** (pastikan user `deploy` memiliki izin tulis ke parent atau direktori project — tanpa `sudo` saat deploy):
   ```bash
   sudo mkdir -p /opt/portofolio
   sudo chown deploy:deploy /opt/portofolio
   ```
   *(Jika folder induk seperti `/opt/apps` sudah dimiliki `deploy`, first-time deploy akan membuat direktori project otomatis melalui `mkdir -p "$VPS_APP_DIR"`.)*
3. **File `.env` di VPS** (opsional pada deploy pertama — tanpa `.env`, website tetap jalan dengan konten default bawaan; wajib jika ingin mengaktifkan `/admin` dan PostgreSQL eksternal):
   ```bash
   nano /opt/portofolio/.env
   ```
   ```dotenv
   ADMIN_ENABLED=true
   DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
   DATABASE_URL_UNPOOLED=postgresql://user:pass@host/dbname?sslmode=require
   ADMIN_PASSWORD=password-minimal-12-karakter
   AUTH_SECRET=hasil-openssl-rand-base64-32
   ```
   File `.env` tidak pernah di-commit ke Git atau dimasukkan ke Docker image, dan tidak akan tertimpa saat workflow mentransfer `docker-compose.yml`.

---

## 4. Alur CI/CD (`.github/workflows/deploy.yml`)

1. **Job 1 — `ci`** (PR, push `main`, `workflow_dispatch`):
   - `npm ci` (termasuk `prisma generate`), `npx tsc --noEmit`, `npm run lint`, `npx next build`.
2. **Job 2 — `build-and-verify`**:
   - Build Docker image `linux/amd64` dengan Buildx + GHA cache.
   - Menjalankan container sementara dan **Docker smoke tests** (`/api/health` → `200`, `/` → `200`, `/projects` → `200`, `/api/admin/upload` → `404` saat admin mati).
   - Khusus non-PR: login GHCR dengan `GITHUB_TOKEN` lalu push tag `sha-<7>` dan `latest`.
3. **Job 3 — `deploy`** (hanya jika non-PR **dan** `vars.ENABLE_AUTO_DEPLOY == 'true'`):
   - Connect runner ke Tailscale via `tailscale/github-action@v3` dengan `tag:ci`.
   - Via `tailscale ssh deploy@<VPS_HOST>`:
     - `mkdir -p "$VPS_APP_DIR"`
     - Transfer atomik `docker-compose.yml` ke VPS (tanpa `git clone`/`git pull` di VPS)
     - Login GHCR menggunakan `GITHUB_TOKEN` (`packages: read`) + otomatis `docker logout` di akhir
     - `IMAGE_TAG=sha-<7> docker compose pull && docker compose up -d` (tanpa `down -v`)
     - Saat container start, `docker-entrypoint.sh` otomatis menjalankan `prisma migrate deploy` (retry 3x) bila `DATABASE_URL` terisi
     - Verifikasi container `portofolio-web` berstatus `healthy` + cetak `docker ps`, `Config.Image`, dan `Image ID` (cetak log & fail job jika gagal)
     - `docker image prune -f` (hanya membersihkan dangling images; tag `sha-...` sebelumnya tetap tersimpan untuk rollback)

---

## 5. Verifikasi & Rollback di VPS

```bash
cd /opt/portofolio

# Cek status & health
docker ps --filter "name=^/portofolio-web$"
docker inspect -f '{{.Config.Image}}' portofolio-web
docker inspect -f '{{.Image}}' portofolio-web

# Cek log aplikasi & migrasi Prisma
docker compose logs -f

# Rollback ke immutable SHA tag sebelumnya
IMAGE_TAG=sha-xxxxxxx docker compose up -d
```
