default:
    @just --list

install:
    pnpm install --frozen-lockfile

dev:
    pnpm dev

check:
    pnpm check

build:
    pnpm build

preview:
    pnpm preview
