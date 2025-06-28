
"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";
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
import RightSidebar from "@/components/right-sidebar";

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
  const { t, direction } = useLanguage();
  const [timeRange, setTimeRange] = useState("3"); // Default to last 3 months
  
  const filteredPosts = useMemo(() => {
    const now = new Date();
    const monthsToSubtract = parseInt(timeRange, 10);
    if (isNaN(monthsToSubtract)) return mockPosts;

    const cutoffDate = subMonths(now, monthsToSubtract);
    return mockPosts.filter(post => post.createdAt >= cutoffDate);
  }, [timeRange]);

  const totalReports = filteredPosts.filter(p => p.type === 'problem').length;
  const solvedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'solved').length;
  const receivedReports = filteredPosts.filter(p => p.type === 'problem' && p.problemStatus === 'received').length;
  const pendingReports = totalReports - solvedReports - receivedReports;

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
      <div className="container mx-auto flex justify-center gap-8">
        <main className="w-full max-w-2xl p-4">
          <div className="flex flex-col gap-4">
              <Card>
                  <CardHeader>
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                          <CardTitle className="flex items-center gap-2">
                              <TrendingUp />
                              {t('statistics_for_city', 'الرياض')}
                          </CardTitle>
                          <div className="flex w-full flex-col sm:flex-row sm:w-auto items-center gap-2">
                               <div className="flex w-full sm:w-auto items-center space-x-2 space-x-reverse">
                                  <Input type="text" placeholder={t('search_by_city')} dir={direction} className="w-full sm:w-auto" />
                                  <Button type="submit" size="icon">
                                      <Search className="h-4 w-4"/>
                                  </Button>
                              </div>
                             <Select value={timeRange} onValueChange={setTimeRange}>
                                  <SelectTrigger className="w-full sm:w-[180px]">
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
                      <CardDescription>{t('problems_by_type_desc')}</CardDescription>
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
          </div>
        </main>
        <aside className="sticky top-[calc(theme(spacing.14)+1rem)] hidden h-fit w-80 flex-col gap-4 lg:flex">
          <RightSidebar />
        </aside>
      </div>
    </AppShell>
  );
}
