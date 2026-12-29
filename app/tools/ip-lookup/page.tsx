'use client'

import { useLanguage } from '@/components/language'
import { ToolLayout } from '@/components/tool-layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Clock, Globe, Loader2, MapPin, Network } from 'lucide-react'
import { useEffect, useState } from 'react'
import { InfoCard } from './info-card'
import { KnowledgeSection } from '@/components/knowledge-section'
import guide from './knowledge.md'

export default function IpLookupPage() {
  const { t } = useLanguage()
  const [ipAddress, setIpAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [currentTime, setCurrentTime] = useState('')

  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)
    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  const lookupIp = async () => {
    if (!ipAddress.trim()) {
      setError('Please enter an IP address')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(`https://ipapi.co/${ipAddress}/json/`)
      const data = await response.json()

      if (data.error) {
        setError(data.reason || 'Invalid IP address')
      } else {
        setResult(data)
      }
    } catch (err) {
      setError(navigator.onLine ? 'Failed to lookup IP address' : 'Connect to the internet to look up an IP address.')
    } finally {
      setLoading(false)
    }
  }

  const getCurrentIp = async () => {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('https://ipapi.co/json/')
      const data = await response.json()
      setResult(data)
      setIpAddress(data.ip)
    } catch (err) {
      setError(navigator.onLine ? 'Failed to get current IP' : 'Connect to the internet to look up an IP address.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (result?.timezone) {
      const updateTime = () => {
        const time = new Date().toLocaleString('en-US', {
          timeZone: result.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
        setCurrentTime(time)
      }

      updateTime()
      const interval = setInterval(updateTime, 1000)
      return () => clearInterval(interval)
    }
  }, [result?.timezone])

  return (
    <ToolLayout
      title="IP Lookup"
      description="Get geolocation information for any IP address"
      icon={Globe}
      badges={[{ label: 'Real-time' }, { label: 'Accurate' }]}
    >
      <Card className="border-2 overflow-hidden">
        <div className="space-y-4 p-6">
          {offline && <p role="status">{t("IP lookup requires an internet connection.")}</p>}
          <div>
            <Label htmlFor="ip-input" className="font-semibold mb-2 block">
              {t("IP Address to Lookup")}
            </Label>
            <div className="flex gap-2">
              <Input
                disabled={offline}
                id="ip-input"
                placeholder={t("Enter IP address (e.g., 8.8.8.8)")}
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && lookupIp()}
                className="flex-1"
              />
              <Button onClick={lookupIp} disabled={loading || offline} className="gap-2">
                {loading && <Loader2 className="h-4 animate-spin w-4" />}
                {loading ? t("Looking up...") : t("Lookup")}
              </Button>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={getCurrentIp}
            disabled={loading || offline}
            className="w-full gap-2"
          >
            <Globe className="h-4 w-4" />
            {t("Detect My IP")}
          </Button>
        </div>

        {error && (
          <div className="border-t bg-red-500/10 p-4">
            <p className="font-medium text-sm text-red-600 dark:text-red-400">
              {t(error)}
            </p>
          </div>
        )}

        {result && (
          <div className="border-t space-y-6 p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InfoCard
                icon={Globe}
                label={t("Location")}
                value={result.country_name}
                subtitle={
                  result.city &&
                  `${result.city}${result.region ? `, ${result.region}` : ''}`
                }
              />

              <InfoCard
                icon={MapPin}
                label={t("Coordinates")}
                value={`${result.latitude}, ${result.longitude}`}
                valueClassName="font-mono"
                subtitle={result.postal && `Postal: ${result.postal}`}
              />

              <InfoCard
                icon={Clock}
                label={t("Timezone")}
                value={result.timezone || 'N/A'}
                subtitle={
                  currentTime && (
                    <span className="font-mono">{currentTime}</span>
                  )
                }
              />

              <InfoCard
                icon={Building2}
                label={t("ISP")}
                value={result.org || 'N/A'}
                valueClassName="break-words"
              />

              <InfoCard
                icon={Network}
                label={t("ASN")}
                value={result.asn || 'N/A'}
                valueClassName="font-mono"
              />
            </div>

            <Card className="bg-secondary/50 border-0 p-4 overflow-hidden">
              <div className="flex mb-3 gap-3 items-start">
                <MapPin className="h-5 text-primary w-5" />
                <div className="font-semibold text-sm">{t("Location Map")}</div>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${result.longitude - 0.1},${result.latitude - 0.1},${result.longitude + 0.1},${result.latitude + 0.1}&layer=mapnik&marker=${result.latitude},${result.longitude}`}
                  allowFullScreen
                />
              </div>
            </Card>
          </div>
        )}
      </Card>
      <KnowledgeSection markdown={guide} />
    </ToolLayout>
  )
}
