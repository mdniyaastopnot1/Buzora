"use client";

import { useEffect, useRef, useState } from "react";
import { mockPitchFeedback, pitchModes, pitchTips, type PitchModeId } from "@/lib/content/pitch";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function PitchPractice() {
  const [selectedMode, setSelectedMode] = useState<PitchModeId | null>(null);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const mode = pitchModes.find((m) => m.id === selectedMode);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const selectMode = async (modeId: PitchModeId) => {
    setSelectedMode(modeId);
    setShowFeedback(false);
    setElapsed(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      alert("Camera access is required for pitch practice. Please allow camera permissions.");
    }
  };

  const startRecording = () => {
    setRecording(true);
    setElapsed(0);
    timerRef.current = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setAnalyzing(true);

    setTimeout(() => {
      setAnalyzing(false);
      setShowFeedback(true);
    }, 2500);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-white">🎤 AI Pitch Practice</h1>
        <p className="mt-2 text-muted-foreground">Practice your startup pitch and get instant AI-powered feedback</p>
      </div>

      {!selectedMode && (
        <div className="grid gap-4 md:grid-cols-3">
          {pitchModes.map((pitchMode) => (
            <Card
              key={pitchMode.id}
              className="cursor-pointer transition hover:border-primary/40"
              onClick={() => void selectMode(pitchMode.id)}
            >
              <h3 className="text-lg font-semibold text-white">
                {pitchMode.icon} {pitchMode.title}
              </h3>
              <p className="mt-1 text-primary">{pitchMode.duration}</p>
              <p className="mt-2 text-sm text-muted-foreground">{pitchMode.description}</p>
            </Card>
          ))}
        </div>
      )}

      {selectedMode && mode && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="space-y-4">
            <div className="aspect-video overflow-hidden rounded-xl bg-black">
              <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
            </div>

            <div className="flex items-center gap-4">
              {!recording ? (
                <Button onClick={startRecording}>
                  <span className="mr-2 text-red-500">●</span> Start Recording
                </Button>
              ) : (
                <Button variant="secondary" onClick={stopRecording}>
                  <span className="mr-2">■</span> Stop Recording
                </Button>
              )}
              <span className={cn("font-mono text-lg", recording && "text-red-400")}>{formatTime(elapsed)}</span>
            </div>

            <Card className="bg-white/5">
              <h4 className="font-medium text-white">💡 Tips for a Great Pitch</h4>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                {pitchTips.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </Card>

            <Button variant="outline" onClick={() => setSelectedMode(null)}>
              Choose different mode
            </Button>
          </Card>

          <div>
            {analyzing && (
              <Card className="flex flex-col items-center py-12">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <p className="mt-4 text-muted-foreground">🤖 AI is analyzing your pitch...</p>
              </Card>
            )}

            {showFeedback && (
              <Card className="space-y-4">
                <h2 className="text-xl font-semibold text-white">🤖 AI Analysis Complete</h2>
                <p className="text-3xl font-bold text-primary">{mockPitchFeedback.overallScore}/100</p>

                <div className="space-y-2">
                  {[
                    { label: "Clarity", score: mockPitchFeedback.clarity },
                    { label: "Confidence", score: mockPitchFeedback.confidence },
                    { label: "Structure", score: mockPitchFeedback.structure },
                    { label: "Engagement", score: mockPitchFeedback.engagement },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{metric.label}</span>
                        <span className="text-white">{metric.score}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full bg-primary" style={{ width: `${metric.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-medium text-white">Strengths</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {mockPitchFeedback.strengths.map((s) => (
                      <li key={s}>✓ {s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-white">Areas for Improvement</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {mockPitchFeedback.improvements.map((s) => (
                      <li key={s}>→ {s}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
