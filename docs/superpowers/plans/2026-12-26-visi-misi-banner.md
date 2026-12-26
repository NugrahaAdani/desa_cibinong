# Visi Misi Banner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a reusable photo banner below the fixed navbar on the visi-misi page.

**Architecture:** Keep `Banner` as a server presentational component. Pass a flexible `sectionTitle` prop, keep "Desa Cibinong" as its main heading, and use the existing static background image with a dark overlay. Add top padding equal to the navbar height inside the component so it starts below the fixed navbar.

**Tech Stack:** Next.js 16 App Router, `next/image`, Tailwind CSS.

---

### Task 1: Implement and mount the banner

**Files:**
- Create: `app/components/banner.tsx`
- Modify: `app/visi-misi/page.tsx`

- [ ] Create a reusable server component with required `sectionTitle: string` prop, local `background.webp` image, `fill`, `preload`, full-width cover crop, dark-green overlay, and centered responsive text. Keep the section label in a smaller text element and use `h1` for "Desa Cibinong". Add `pt-20` to reserve the fixed navbar's height.
- [ ] Render `<Banner sectionTitle="Visi Misi" />` directly after `<Nav />` in the visi-misi page.
- [ ] Run `pnpm lint` from `webcibinong` and confirm ESLint succeeds.
