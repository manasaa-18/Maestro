"use client"

import { useState, useTransition } from "react"
import { DashboardCharts } from "@/components/dashboard-charts"
import { ReconciliationTable } from "@/components/reconciliation-table"
import { AlertsPanel } from "@/components/alerts-panel"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useSWRConfig } from "swr"
import { clearAll } from "@/lib/recon-store"

export default function DashboardPage() {
  const { mutate } = useSWRConfig()
  const [isPending, startTransition] = useTransition()
  const [open, setOpen] = useState(false)

  function handleClearAll() {
    startTransition(async () => {
      await clearAll(mutate)
      setOpen(false)
    })
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">AI Dashboard</h1>

        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogTrigger asChild>
            <Button variant="outline" aria-label="Clear all reconciliation data">
              Clear All
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear all data?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove all reconciliation records, alerts,
                and chart data. This action can't be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearAll} disabled={isPending}>
                {isPending ? "Clearing…" : "Clear All"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DashboardCharts />
        </div>
        <AlertsPanel />
        <div className="lg:col-span-3">
          <ReconciliationTable />
        </div>
      </section>
    </main>
  )
}