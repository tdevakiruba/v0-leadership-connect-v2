import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Download, Share2, Lock, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface CourseCompletionCardProps {
  isUnlocked: boolean
  earnedCount: number
  totalCount: number
  recipientName?: string | null
  onDownload: () => void
  onShare: () => void
}

export function CourseCompletionCard({
  isUnlocked,
  earnedCount,
  totalCount,
  recipientName,
  onDownload,
  onShare,
}: CourseCompletionCardProps) {
  const remaining = totalCount - earnedCount

  return (
    <section aria-labelledby="course-completion-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="course-completion-heading" className="text-lg font-semibold">
          Course Completion
        </h2>
        <Badge variant="secondary" className="gap-1.5">
          {isUnlocked ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-signal-g" />
          ) : (
            <Lock className="h-3.5 w-3.5" />
          )}
          {isUnlocked ? "Unlocked" : "Locked"}
        </Badge>
      </div>

      <Card
        className={cn(
          "relative overflow-hidden",
          isUnlocked ? "ring-1 ring-accent/50" : "border-dashed"
        )}
      >
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="relative shrink-0 self-center">
              <Image
                src="/images/leadership-reboot-seal.png"
                alt="Leadership Reboot certification seal"
                width={128}
                height={128}
                className={cn(
                  "h-28 w-28 md:h-32 md:w-32 object-contain transition-all",
                  !isUnlocked && "grayscale opacity-40"
                )}
              />
              {!isUnlocked && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-sm">
                    <Lock className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-3 text-center md:text-left">
              <Image
                src="/images/leadership-reboot-logo.png"
                alt="Leadership Reboot"
                width={220}
                height={60}
                className={cn(
                  "h-10 w-auto object-contain self-center md:self-start",
                  !isUnlocked && "opacity-60"
                )}
              />
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Certificate of Completion
                </p>
                <p className="font-semibold text-xl mt-0.5 text-balance">
                  Leadership Reboot
                </p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {isUnlocked
                  ? `Congratulations, ${recipientName || "Leader"}. You have mastered all ${totalCount} SIGNAL executive milestones and completed the 90-day leadership transformation program.`
                  : `Complete all ${totalCount} executive milestones to unlock your official Leadership Reboot course completion certificate.`}
              </p>

              {!isUnlocked && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Milestones achieved</span>
                    <span className="text-xs font-medium">
                      {earnedCount}/{totalCount}
                    </span>
                  </div>
                  <Progress
                    value={(earnedCount / totalCount) * 100}
                    className="h-1.5"
                    aria-label={`${earnedCount} of ${totalCount} milestones achieved`}
                  />
                  <p className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-muted-foreground/70">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    {remaining} {remaining === 1 ? "milestone" : "milestones"} to unlock
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-row md:flex-col gap-2 md:w-44 shrink-0">
              <Button
                className="flex-1 gap-1.5"
                onClick={onDownload}
                disabled={!isUnlocked}
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-1.5 bg-transparent"
                onClick={onShare}
                disabled={!isUnlocked}
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
