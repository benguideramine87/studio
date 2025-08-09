
"use client"

import * as React from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import SearchDialog from "@/components/search-dialog"
import { useLanguage } from "@/context/language-context"

export default function SearchPopover({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage()
  const [dialogOpen, setDialogOpen] = React.useState(false)

  // This will close the popover when the dialog opens.
  React.useEffect(() => {
    if (dialogOpen) {
      // Find the popover trigger and click it to close the popover.
      // This is a bit of a hack, but it's a simple way to close the popover.
      const trigger = document.querySelector('[data-state="open"][aria-haspopup="dialog"]');
      if (trigger instanceof HTMLElement) {
        trigger.click();
      }
    }
  }, [dialogOpen]);

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          {children}
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4">
          <div className="flex flex-col gap-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setDialogOpen(true)}
            >
              {t('search_advanced')}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      {/* This is the controlled Dialog */}
      <SearchDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  )
}
