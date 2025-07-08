"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { Trophy } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/context/auth-context";
import { countries } from "@/lib/countries";
import { mockCityRankings } from "@/lib/mock-data";
import StarRating from "@/components/star-rating";

export default function RankingsPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [selectedCountry, setSelectedCountry] = useState(user ? "SA" : "SA");
  
  const countryName = countries.find(c => c.value === selectedCountry)?.labelKey || '';
  
  const rankings = useMemo(() => {
    // In a real app, this would be filtered by selectedCountry
    return mockCityRankings
      .sort((a, b) => b.citizenRating - a.citizenRating)
      .map((city, index) => ({ ...city, rank: index + 1 }));
  }, [selectedCountry]);

  return (
    <AppShell>
      <main className="w-full p-4">
        <div className="flex flex-col gap-4">
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex-1">
                            <CardTitle className="flex items-center gap-2">
                                <Trophy />
                                {t('city_rankings_for_country', t(countryName))}
                            </CardTitle>
                             <CardDescription>{t('rankings_page_desc_citizen')}</CardDescription>
                        </div>
                        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:min-w-[220px]">
                           <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                                <SelectTrigger>
                                    <SelectValue placeholder={t('country_placeholder')} />
                                </SelectTrigger>
                                <SelectContent>
                                    {countries.map(c => <SelectItem key={c.value} value={c.value}>{t(c.labelKey)}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="pt-2">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px] text-center">#</TableHead>
                                <TableHead>{t('table_city')}</TableHead>
                                <TableHead className="text-center">{t('table_citizen_rating')}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rankings.map((item) => (
                                <TableRow key={item.city}>
                                    <TableCell className="text-center font-bold text-lg">{item.rank}</TableCell>
                                    <TableCell className="font-medium">{item.city}</TableCell>
                                    <TableCell className="flex justify-center">
                                      <StarRating rating={item.citizenRating} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </main>
    </AppShell>
  );
}
