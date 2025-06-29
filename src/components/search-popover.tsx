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

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          {children}
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4">
          <div className="flex flex-col gap-4">
            <Input placeholder={t('keywords_placeholder')} />
            <Button className="w-full">{t('search')}</Button>
            <Button 
              variant="link" 
              className="p-0 h-auto justify-center text-sm" 
              onClick={() => setDialogOpen(true)}
            >
              {t('search_advanced_link')}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      {/* This is the controlled Dialog */}
      <SearchDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  )
}
