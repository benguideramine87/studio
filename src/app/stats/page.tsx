
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { BarChart3, Search, TrendingUp, CheckCircle, Clock } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockPosts } from "@/lib/mock-data";

const totalReports = mockPosts.filter(p => p.type === 'problem').length;
const solvedReports = mockPosts.filter(p => p.type === 'problem' && p.isDone).length;
const pendingReports = totalReports - solvedReports;


export default function StatsPage() {
  const { t, direction } = useLanguage();

  const problemTypeChartData = [
      { type: t('infrastructure'), count: mockPosts.filter(p => p.problemType === 'infrastructure').length },
      { type: t('municipal'), count: mockPosts.filter(p => p.problemType === 'municipal').length },
      { type: t('health'), count: mockPosts.filter(p => p.problemType === 'health').length },
      { type: t('administrative'), count: mockPosts.filter(p => p.problemType === 'administrative').length },
  ];

  return (
    <AppShell>
      <div className="container mx-auto max-w-4xl p-4">
        <div className="flex flex-col gap-4">
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 />
                            {t('statistics_for_city', 'الرياض')}
                        </CardTitle>
                        <div className="flex w-full max-w-sm items-center space-x-2 space-x-reverse">
                            <Input type="text" placeholder={t('search_by_city')} dir={direction} />
                            <Button type="submit" size="icon">
                                <Search className="h-4 w-4"/>
                            </Button>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t('total_reports')}</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalReports}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t('solved_reports')}</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{solvedReports}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{t('pending_reports')}</CardTitle>
                        <Clock className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingReports}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{t('problems_by_type')}</CardTitle>
                    <CardDescription>{t('problems_by_type_desc')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={problemTypeChartData} layout="vertical" margin={{ top: 5, right: 20, left: direction === 'rtl' ? 10 : 40, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" reversed={direction === 'rtl'} />
                            <YAxis 
                                type="category" 
                                dataKey="type" 
                                width={80} 
                                tickLine={false} 
                                axisLine={false}
                                orientation={direction === 'rtl' ? 'right' : 'left'}
                             />
                            <Tooltip
                                cursor={{fill: 'hsl(var(--muted))'}}
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: 'var(--radius)',
                                    direction: direction
                                }}
                            />
                            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
      </div>
    </AppShell>
  );
}
