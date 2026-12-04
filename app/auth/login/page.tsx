'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { getSupabase, hasSupabaseConfig } from '@/lib/supabase'

export default function Login() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const [registering, setRegistering] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const client = getSupabase()
    if (!client) return

    const { data: { subscription } } = client.auth.onAuthStateChange((event, nextSession) => {
      if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        setSession(nextSession)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const client = getSupabase()
    if (!client || loading) return
    const fields = new FormData(event.currentTarget)
    const credentials = {
      email: String(fields.get('email') ?? '').trim(),
      password: String(fields.get('password') ?? ''),
    }

    setLoading(true)
    setError('')
    setNotice('')

    try {
      if (registering) {
        const { data, error } = await client.auth.signUp(credentials)
        if (error) {
          setError('注册失败，请检查邮箱和密码后重试。')
        } else if (!data.session) {
          setNotice('如果邮箱可以注册，你会收到确认邮件。请确认后再登录。')
          setRegistering(false)
        }
      } else {
        const { error } = await client.auth.signInWithPassword(credentials)
        if (error) setError('登录失败，请检查邮箱、密码和邮箱验证状态后重试。')
      }
    } catch {
      setError('暂时无法连接登录服务，请稍后重试。')
    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    const client = getSupabase()
    if (!client || loading) return
    setLoading(true)
    setError('')
    setNotice('')
    try {
      const { error } = await client.auth.signOut()
      if (error) setError('退出失败，请稍后重试。')
    } catch {
      setError('退出失败，请稍后重试。')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main id="main-content" className="shell detail">
      <div className="account-panel">
        <h1>{session ? '账户' : registering ? '创建账户' : '登录 Opinions'}</h1>
        {!hasSupabaseConfig && <p>登录服务暂未配置。你仍然可以浏览文章和提交反馈。</p>}
        {hasSupabaseConfig && session === undefined && <p role="status">正在检查登录状态…</p>}
        {error && <p role="alert" className="form-error">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        {session && (
          <>
            <p>已登录为 {session.user.email}</p>
            <button className="button outline-button" type="button" disabled={loading} onClick={signOut}>{loading ? '正在退出…' : '退出登录'}</button>
          </>
        )}
        {session === null && (
          <form className="account-form" onSubmit={submit}>
            <label htmlFor="account-email">邮箱</label>
            <input id="account-email" name="email" type="email" autoComplete="email" required />
            <label htmlFor="account-password">密码</label>
            <input key={String(registering)} id="account-password" name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} minLength={registering ? 6 : undefined} required />
            <button className="button primary-button" type="submit" disabled={loading}>{loading ? '正在提交…' : registering ? '注册' : '登录'}</button>
            <button className="text-button" type="button" disabled={loading} onClick={() => { setRegistering(!registering); setError(''); setNotice('') }}>
              {registering ? '已有账户？登录' : '创建账户'}
            </button>
          </form>
        )}
        <Link className="text-link" href="/">返回首页</Link>
      </div>
    </main>
  )
}
