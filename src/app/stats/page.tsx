
"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { TrendingUp, Trophy, Filter } from "lucide-react";
import { mockPosts, mockCityRankings } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Post } from "@/lib/types";
import { Bar, BarChart, CartesianGrid, LabelList, Pie, PieChart, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { subDays, subMonths } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import { countries } from "@/lib/countries";
import { Button } from "@/components/ui/button";
import StarRating from "@/components/star-rating";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";

const pieChartConfig = {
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

const barChartConfig = {
  total: {
    label: "Total",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export default function StatsPage() {
  const { t } = useLanguage();
  const { user } = useAuth();

  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  // Filter states
  const [timeRange, setTimeRange] = useState("all");
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>(user ? "TN" : undefined);
  const [citySearch, setCitySearch] = useState("");
  
  // The city that is actively being displayed
  const [activeCity, setActiveCity] = useState(user?.homeLocation?.city || "تونس");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (citySearch.trim()) {
      setActiveCity(citySearch.trim());
    }
    setIsFilterSheetOpen(false); // Close sheet after search
  };
  
  const filteredPosts = useMemo(() => {
    const now = new Date();
    let cutoffDate: Date | null = null;

    switch(timeRange) {
        case 'day':
            cutoffDate = subDays(now, 1);
            break;
        case 'week':
            cutoffDate = subDays(now, 7);
            break;
        case 'month':
            cutoffDate = subMonths(now, 1);
            break;
        case '3months':
            cutoffDate = subMonths(now, 3);
            break;
        case 'all':
        default:
            cutoffDate = null;
            break;
    }
    
    return mockPosts.filter(post => {
      const cityMatch = post.location?.includes(activeCity);
      if (!cityMatch) {
        return false;
      }
      
      if (cutoffDate && post.createdAt < cutoffDate) {
        return false;
      }

      return true;
    });
  }, [timeRange, activeCity]);

  const rankings = useMemo(() => {
    return mockCityRankings
      .sort((a, b) => b.citizenRating - a.citizenRating)
      .map((city, index) => ({ ...city, rank: index + 1 }));
  }, []);

  const cityData = useMemo(() => {
    return rankings.find(c => c.city === activeCity);
  }, [activeCity, rankings]);

  const totalReports = filteredPosts.filter(p => p.type === 'problem').length;
  const solvedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'solved').length;
  const receivedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'received').length;
  const pendingReports = totalReports - solvedReports - receivedReports;
  const hasData = totalReports > 0;

  const pieChartData = [
    { name: t('pending_reports'), value: pendingReports, fill: "var(--color-pending)" },
    { name: t('received_reports'), value: receivedReports, fill: "var(--color-received)" },
    { name: t('solved_reports'), value: solvedReports, fill: "var(--color-solved)" },
  ];

  // Translate pie chart config labels
  pieChartConfig.solved.label = t('solved_reports');
  pieChartConfig.received.label = t('received_reports');
  pieChartConfig.pending.label = t('pending_reports');

  const problemTypes: Exclude<Post['problemType'], undefined>[] = ['roads', 'sanitation', 'public_lighting', 'green_spaces', 'other'];

  const problemTypeStats = useMemo(() => {
    return problemTypes.map(type => {
        const total = filteredPosts.filter(p => p.problemType === type).length;
        const solved = filteredPosts.filter(p => p.problemType === type && p.problemStatus === 'solved').length;
        const received = filteredPosts.filter(p => p.problemType === type && p.problemStatus === 'received').length;
        const pending = total - solved - received;
        return { type, total, solved, received, pending };
    });
  }, [filteredPosts]);

  const barChartData = useMemo(() => {
    return problemTypes.map(type => ({
      type: t(type),
      total: filteredPosts.filter(p => p.problemType === type).length,
    }));
  }, [filteredPosts, t]);

  barChartConfig.total.label = t('table_total');

  return (
    <AppShell>
      <main className="w-full p-4">
        <div className="flex flex-col gap-4">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp />
                                {t('statistics_for_city', activeCity)}
                            </CardTitle>
                             <CardDescription>{t('statistics_page_desc')}</CardDescription>
                        </div>
                        
                        <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>{t('search_advanced')}</SheetTitle>
                                    <SheetDescription>{t('statistics_page_desc')}</SheetDescription>
                                </SheetHeader>
                                <div className="py-4 space-y-4">
                                    <div className="space-y-2">
                                        <Label>{t('country')}</Label>
                                        <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('country_placeholder')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {countries.map(c => <SelectItem key={c.value} value={c.value}>{t(c.labelKey)}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <form onSubmit={handleSearch} className="space-y-2">
                                         <Label htmlFor="city-search-input">{t('city')}</Label>
                                         <div className="flex gap-2">
                                            <Input 
                                                id="city-search-input"
                                                placeholder={t('search_by_city')} 
                                                disabled={!selectedCountry}
                                                value={citySearch}
                                                onChange={(e) => setCitySearch(e.target.value)}
                                            />
                                            <Button type="submit" disabled={!citySearch.trim()}>{t('search')}</Button>
                                         </div>
                                    </form>

                                    <div className="space-y-2">
                                        <Label>{t('time_range')}</Label>
                                        <Select value={timeRange} onValueChange={(value) => {
                                            setTimeRange(value);
                                            setIsFilterSheetOpen(false);
                                        }}>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('time_range')} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="day">{t('last_24_hours')}</SelectItem>
                                                <SelectItem value="week">{t('last_week')}</SelectItem>
                                                <SelectItem value="month">{t('last_month')}</SelectItem>
                                                <SelectItem value="3months">{t('last_3_months')}</SelectItem>
                                                <SelectItem value="all">{t('all_time')}</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </CardHeader>
            </Card>

            {!(cityData || hasData) ? (
                 <Card>
                    <CardContent className="py-16 text-center text-muted-foreground">
                        <p>{t('no_stats_for_city', activeCity)}</p>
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
                                <div className="flex items-baseline gap-4">
                                    <p className="text-3xl font-bold">{cityData.citizenRating.toFixed(1)} / 5</p>
                                    <p className="text-lg font-bold text-muted-foreground">{t('rank_prefix')} #{cityData.rank}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {t('based_on_citizen_reviews')}
                                </p>
                            </CardContent>
                             <CardFooter className="justify-center">
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="link">{t('view_full_rankings')}</Button>
                                    </SheetTrigger>
                                    <SheetContent side="bottom" className="h-[80%]">
                                        <SheetHeader className="text-left">
                                            <SheetTitle className="flex items-center gap-2">
                                                <Trophy />
                                                {t('city_rankings_title')}
                                            </SheetTitle>
                                            <SheetDescription>
                                                {t('rankings_page_desc_citizen')}
                                            </SheetDescription>
                                        </SheetHeader>
                                        <div className="py-4 overflow-auto h-[calc(100%-80px)]">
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
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </CardFooter>
                        </Card>
                    )}

                    {hasData && (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-baseline justify-between gap-2">
                                        <span>{t('number_of_reports')}</span>
                                        <span className="text-2xl font-bold">{totalReports}</span>
                                    </CardTitle>
                                    <CardDescription>{t('number_of_reports_desc', activeCity)}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ChartContainer config={barChartConfig} className="h-[350px] w-full">
                                        <BarChart accessibilityLayer data={barChartData} margin={{ top: 30, right: 20, left: -10, bottom: 60 }}>
                                            <CartesianGrid vertical={false} />
                                            <XAxis
                                                dataKey="type"
                                                tickLine={false}
                                                axisLine={false}
                                                stroke="hsl(var(--muted-foreground))"
                                                interval={0}
                                                angle={-45}
                                                textAnchor="end"
                                                tick={{ fontSize: 12 }}
                                            />
                                            <YAxis stroke="hsl(var(--muted-foreground))" />
                                            <ChartTooltip
                                                cursor={false}
                                                content={<ChartTooltipContent indicator="dot" />}
                                            />
                                            <Bar dataKey="total" fill="var(--color-total)" radius={4}>
                                              <LabelList dataKey="total" position="top" offset={4} className="fill-foreground" fontSize={12} />
                                            </Bar>
                                        </BarChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('reports_overview')}</CardTitle>
                                    <CardDescription>{t('reports_overview_desc')}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center gap-x-8 gap-y-4 p-6 sm:flex-row">
                                    <ChartContainer
                                        config={pieChartConfig}
                                        className="mx-auto aspect-square h-[200px] flex-shrink-0"
                                    >
                                        <PieChart>
                                            <ChartTooltip
                                                cursor={false}
                                                content={<ChartTooltipContent hideLabel />}
                                            />
                                            <Pie
                                                data={pieChartData}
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
                                    <CardDescription>{t('problems_by_type_desc', activeCity)}</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="px-2">{t('table_type')}</TableHead>
                                                <TableHead className="text-center px-2">{t('table_total')}</TableHead>
                                                <TableHead className="text-center px-2">{t('table_pending')}</TableHead>
                                                <TableHead className="text-center px-2">{t('table_received')}</TableHead>
                                                <TableHead className="text-center px-2">{t('table_solved')}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {problemTypeStats.map((item) => (
                                                <TableRow key={item.type}>
                                                    <TableCell className="p-2 font-medium">{t(item.type)}</TableCell>
                                                    <TableCell className="p-2 text-center font-semibold">{item.total}</TableCell>
                                                    <TableCell className="p-2 text-center font-semibold text-gray-500">{item.pending}</TableCell>
                                                    <TableCell className="p-2 text-center font-semibold text-orange-500">{item.received}</TableCell>
                                                    <TableCell className="p-2 text-center font-semibold text-green-600">{item.solved}</TableCell>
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
    
