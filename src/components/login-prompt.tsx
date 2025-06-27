
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export default function LoginPrompt({ title, description }: { title: string, description: string }) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[calc(100vh-150px)] items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/auth">{t('login')}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/auth">{t('create_account')}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
