import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { userApi } from '../api/user'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Spinner from '../components/ui/Spinner'

export default function ProfilePage() {
  const userId = useAuthStore((s) => s.userId)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!userId) return
    userApi.getProfile(userId).then(({ data }) => {
      setFirstName(data.firstName || '')
      setLastName(data.lastName || '')
      setPhone(data.phone || '')
      setAddress(data.address || '')
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [userId])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) return

    setSaving(true)
    try {
      await userApi.updateProfile(userId, { firstName, lastName, phone, address })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner size="lg" />

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-8">Profile</h1>

      <form onSubmit={handleSave} className="space-y-4">
        {saved && (
          <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm">
            Profile saved successfully!
          </div>
        )}
        <Input label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <Input label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Input label="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
        <Button type="submit" className="w-full" loading={saving}>
          Save Profile
        </Button>
      </form>
    </div>
  )
}