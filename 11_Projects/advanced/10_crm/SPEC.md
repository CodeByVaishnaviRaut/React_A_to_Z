# 📇 Project 10 — CRM

**Modules**: 4, 6, 10

## Requirements
- Contacts list with infinite scroll OR DataGrid with server pagination.
- Contact detail with tabs (Overview, Activity, Notes).
- Create / edit contact (multi-step form with wizard).
- Tasks board (Kanban) per contact.
- Activity timeline.
- Optimistic UI on actions.
- Charts: conversion funnel, pipeline value.

## Architecture
- React Query for cache + optimistic updates.
- React Hook Form + Zod for the wizard.
- Compound components for the wizard (Step, NextButton).
