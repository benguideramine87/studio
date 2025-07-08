
"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { TrendingUp, Search } from "lucide-react";
import { mockPosts, mockCityRankings } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Post } from "@/lib/types";
import { Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { subMonths } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import { countries } from "@/lib/countries";
import { Button } from "@/components/ui/button";
import StarRating from "@/components/star-rating";

const chartConfig = {
    solved: {
      label: "Solved",
      color: "hsl(var(--chart-2))", // Green
    },
    received: {
      label: "Received",
      color: "hsl(var(--chart-3))", // Orange
    },
    pending: {
      label: "Pending",
      color: "hsl(var(--muted-foreground))", // Gray
    },
} satisfies ChartConfig

export default function StatsPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState("12"); // Default to last 12 months
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>(user ? "SA" : undefined);
  const [citySearch, setCitySearch] = useState("");
  const [selectedCity, setSelectedCity] = useState(user?.city || "الرياض");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (citySearch.trim()) {
      setSelectedCity(citySearch.trim());
    }
  };
  
  const filteredPosts = useMemo(() => {
    const now = new Date();
    const monthsToSubtract = parseInt(timeRange, 10);
    const cutoffDate = isNaN(monthsToSubtract) ? null : subMonths(now, monthsToSubtract);
    
    return mockPosts.filter(post => {
      const cityMatch = post.location?.includes(selectedCity);
      if (!cityMatch) {
        return false;
      }
      
      if (cutoffDate && post.createdAt < cutoffDate) {
        return false;
      }

      return true;
    });
  }, [timeRange, selectedCity]);

  const cityData = useMemo(() => {
    return mockCityRankings.find(c => c.city === selectedCity);
  }, [selectedCity]);

  const totalReports = filteredPosts.filter(p => p.type === 'problem').length;
  const solvedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'solved').length;
  const receivedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'received').length;
  const pendingReports = totalReports - solvedReports - receivedReports;
  const hasData = totalReports > 0;

  const chartData = [
    { name: t('pending_reports'), value: pendingReports, fill: "var(--color-pending)" },
    { name: t('received_reports'), value: receivedReports, fill: "var(--color-received)" },
    { name: t('solved_reports'), value: solvedReports, fill: "var(--color-solved)" },
  ];

  // Translate chart config labels
  chartConfig.solved.label = t('solved_reports');
  chartConfig.received.label = t('received_reports');
  chartConfig.pending.label = t('pending_reports');

  const problemTypes: Exclude<Post['problemType'], undefined>[] = ['infrastructure', 'health', 'administrative', 'other'];

  const problemTypeStats = problemTypes.map(type => {
      const total = filteredPosts.filter(p => p.problemType === type).length;
      const solved = filteredPosts.filter(p => p.problemType === type && p.problemStatus === 'solved').length;
      const received = filteredPosts.filter(p => p.problemType === type && p.problemStatus === 'received').length;
      const pending = total - solved - received;
      return { type, total, solved, received, pending };
  });

  return (
    <AppShell>
      <main className="w-full p-4">
        <div className="flex flex-col gap-4">
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex-1">
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp />
                                {t('statistics_for_city', selectedCity)}
                            </CardTitle>
                             <CardDescription>{t('statistics_page_desc')}</CardDescription>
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
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <div className="relative w-full">
                                    <Search className="absolute rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input 
                                        placeholder={t('search_by_city')} 
                                        className="rtl:pr-10 ltr:pl-10" 
                                        disabled={!selectedCountry}
                                        value={citySearch}
                                        onChange={(e) => setCitySearch(e.target.value)}
                                    />
                                </div>
                                <Button type="submit" variant="outline" disabled={!citySearch.trim()}>{t('search')}</Button>
                            </form>
                           <Select value={timeRange} onValueChange={setTimeRange}>
                                <SelectTrigger>
                                    <SelectValue placeholder={t('time_range')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="3">{t('last_3_months')}</SelectItem>
                                    <SelectItem value="6">{t('last_6_months')}</SelectItem>
                                    <SelectItem value="9">{t('last_9_months')}</SelectItem>
                                    <SelectItem value="12">{t('last_year')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            {!(cityData || hasData) ? (
                 <Card>
                    <CardContent className="py-16 text-center text-muted-foreground">
                        <p>{t('no_stats_for_city', selectedCity)}</p>
                    </CardContent>
                </Card>
            ) : (
                <>
                    {cityData && (
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('quality_of_life_rating')}</CardTitle>
                                <CardDescription>{t('quality_of_life_rating_desc')}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-col items-center gap-2 pt-2">
                                <StarRating rating={cityData.citizenRating} />
                                <p className="text-3xl font-bold">{cityData.citizenRating.toFixed(1)} / 5</p>
                                <p className="text-sm text-muted-foreground">
                                    {t('based_on_citizen_reviews')}
                                </p>
                            </CardContent>
                        </Card>
                    )}

                    {hasData && (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('reports_overview')}</CardTitle>
                                    <CardDescription>{t('reports_overview_desc')}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center gap-x-8 gap-y-4 p-6 sm:flex-row">
                                    <ChartContainer
                                        config={chartConfig}
                                        className="mx-auto aspect-square h-[200px] flex-shrink-0"
                                    >
                                        <PieChart>
                                            <ChartTooltip
                                                cursor={false}
                                                content={<ChartTooltipContent hideLabel />}
                                            />
                                            <Pie
                                                data={chartData}
                                                dataKey="value"
                                                nameKey="name"
                                                outerRadius={100}
                                                innerRadius={0}
                                                strokeWidth={2}
                                            />
                                        </PieChart>
                                    </ChartContainer>
                                    <div className="flex w-full max-w-xs flex-col gap-4 text-base">
                                        <div className="flex items-center justify-between font-bold">
                                            <span>{t('total_reports')}</span>
                                            <span>{totalReports}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-muted-foreground"></div>
                                                <span>{t('pending_reports')}</span>
                                            </div>
                                            <span className="font-semibold text-foreground">{pendingReports}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-3))]"></div>
                                                <span>{t('received_reports')}</span>
                                            </div>
                                            <span className="font-semibold text-foreground">{receivedReports}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-2))]"></div>
                                                <span>{t('solved_reports')}</span>
                                            </div>
                                            <span className="font-semibold text-foreground">{solvedReports}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('problems_by_type')}</CardTitle>
                                    <CardDescription>{t('problems_by_type_desc', selectedCity)}</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>{t('table_type')}</TableHead>
                                                <TableHead className="text-center">{t('table_total')}</TableHead>
                                                <TableHead className="text-center">{t('table_pending')}</TableHead>
                                                <TableHead className="text-center">{t('table_received')}</TableHead>
                                                <TableHead className="text-center">{t('table_solved')}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {problemTypeStats.map((item) => (
                                                <TableRow key={item.type}>
                                                    <TableCell className="font-medium">{t(item.type)}</TableCell>
                                                    <TableCell className="text-center font-semibold">{item.total}</TableCell>
                                                    <TableCell className="text-center font-semibold text-gray-500">{item.pending}</TableCell>
                                                    <TableCell className="text-center font-semibold text-orange-500">{item.received}</TableCell>
                                                    <TableCell className="text-center font-semibold text-green-600">{item.solved}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </>
                    )}
                </>
            )}
        </div>
      </main>
    </AppShell>
  );
}
