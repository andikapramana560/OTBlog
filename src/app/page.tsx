import { redirect } from 'next/navigation'

// This page only redirects to the preferred language route.
export default function RootPage() {
  redirect('/en')
}
