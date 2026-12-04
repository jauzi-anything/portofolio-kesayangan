-- AlterTable
ALTER TABLE "Experience" ADD COLUMN     "gallery" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "logo" TEXT NOT NULL DEFAULT '';
