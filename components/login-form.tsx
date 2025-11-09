'use client'

import { cn } from '@/lib/utils'
import { createClient } from '@/lib/client'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useState } from 'react'

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  const [error, setError] = useState<string | null>(null)
  const [activeProvider, setActiveProvider] = useState<'github' | 'google' | null>(null)

  const handleSocialLogin = async (provider: 'github' | 'google') => {
    const supabase = createClient()
    setError(null)
    setActiveProvider(provider)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/oauth?next=/protected`,
        },
      })

      if (error) throw error
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
      setActiveProvider(null)
    }
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Welcome!</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            {error && <p className="text-sm text-destructive-500">{error}</p>}
            <Button
              type="button"
              className="w-full"
              disabled={activeProvider !== null}
              onClick={() => handleSocialLogin('github')}
            >
              {activeProvider === 'github' ? 'Connecting...' : 'Continue with GitHub'}
            </Button>
            <Button
              type="button"
              className="w-full"
              variant="outline"
              disabled={activeProvider !== null}
              onClick={() => handleSocialLogin('google')}
            >
              {activeProvider === 'google' ? 'Connecting...' : 'Continue with Google'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
