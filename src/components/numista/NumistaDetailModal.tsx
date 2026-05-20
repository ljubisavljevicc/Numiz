"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Coins, FileText, Ruler, Weight, Tag } from "lucide-react";
import type { NumistaTypeDetail } from "@/types/numista";

interface NumistaDetailModalProps {
  id: number | null;
  onClose: () => void;
}

function DetailRow({ label, value }: { label: string; value?: string | number | null }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b" style={{ borderColor: "#1e1e2a" }}>
      <span className="text-xs text-[#8888a0] flex-shrink-0">{label}</span>
      <span className="text-xs text-[#f0f0f5] text-right">{value}</span>
    </div>
  );
}

export function NumistaDetailModal({ id, onClose }: NumistaDetailModalProps) {
  const [detail, setDetail] = useState<NumistaTypeDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [obvFull, setObvFull] = useState(false);

  useEffect(() => {
    if (!id) { setDetail(null); return; }
    setLoading(true);
    setDetail(null);
    fetch(`/api/numista/types/${id}`)
      .then((r) => r.json())
      .then((data) => { setDetail(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const yearRange = detail
    ? detail.min_year && detail.max_year
      ? detail.min_year === detail.max_year ? String(detail.min_year) : `${detail.min_year}–${detail.max_year}`
      : detail.min_year ? String(detail.min_year) : "—"
    : "";

  return (
    <AnimatePresence>
      {id !== null && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as any }}
            className="fixed right-0 top-0 bottom-0 z-50 overflow-y-auto"
            style={{
              width: "min(480px, 100vw)",
              background: "#0f0f14",
              borderLeft: "1px solid #1e1e2a",
            }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4"
              style={{ background: "rgba(15,15,20,0.95)", borderBottom: "1px solid #1e1e2a", backdropFilter: "blur(8px)" }}>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">Numista</span>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#1e1e2a] transition-colors text-[#8888a0] hover:text-[#f0f0f5]">
                <X className="size-4" />
              </button>
            </div>

            {loading && (
              <div className="flex flex-col gap-4 p-5">
                {[180, 32, 20, 20, 20, 20].map((h, i) => (
                  <div key={i} className="rounded-xl animate-pulse" style={{ height: h, background: "#141419" }} />
                ))}
              </div>
            )}

            {detail && (
              <div className="p-5 space-y-5">
                {/* Images */}
                <div className="flex gap-2">
                  {[detail.obverse, detail.reverse].map((side, i) => {
                    if (!side?.picture && !side?.thumbnail) return null;
                    const src = (i === 0 && obvFull) ? side.picture! : side.thumbnail!;
                    return (
                      <div key={i} className="relative flex-1 rounded-xl overflow-hidden cursor-zoom-in"
                        style={{ height: "180px", background: "#141419" }}
                        onClick={() => i === 0 && setObvFull((v) => !v)}>
                        <Image src={src} alt={i === 0 ? "Obverse" : "Reverse"} fill className="object-contain p-2" />
                        <div className="absolute bottom-2 left-2 text-[9px] px-1.5 py-0.5 rounded"
                          style={{ background: "rgba(0,0,0,0.7)", color: "#8888a0" }}>
                          {i === 0 ? "Obverse" : "Reverse"}
                        </div>
                        {side.picture_copyright && (
                          <div className="absolute bottom-2 right-2 text-[8px] text-[#4a4a60] max-w-[100px] text-right leading-tight">
                            © {side.picture_copyright}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {!detail.obverse?.thumbnail && !detail.reverse?.thumbnail && (
                    <div className="flex-1 rounded-xl flex items-center justify-center" style={{ height: "120px", background: "#141419" }}>
                      {detail.category === "banknote" ? <FileText className="size-8 text-[#2a2a38]" /> : <Coins className="size-8 text-[#2a2a38]" />}
                    </div>
                  )}
                </div>

                {/* Title */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-bold text-[#f0f0f5] leading-snug">{detail.title}</h2>
                    <a href={detail.url} target="_blank" rel="noopener noreferrer"
                      className="flex-shrink-0 p-1.5 rounded-lg text-[#8888a0] hover:text-[#d4af37] transition-colors"
                      style={{ background: "#1e1e2a" }}>
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-sm text-[#8888a0]">{detail.issuer.name}</span>
                    {yearRange && <span className="text-sm text-[#8888a0]">· {yearRange}</span>}
                    <span className="text-[10px] px-2 py-0.5 rounded-full capitalize font-medium"
                      style={{ background: detail.category === "banknote" ? "rgba(59,130,246,0.12)" : "rgba(212,175,55,0.10)", color: detail.category === "banknote" ? "#3b82f6" : "#d4af37", border: `1px solid ${detail.category === "banknote" ? "rgba(59,130,246,0.25)" : "rgba(212,175,55,0.25)"}` }}>
                      {detail.category}
                    </span>
                  </div>
                </div>

                {/* Specs */}
                <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2">Specifications</div>
                  <DetailRow label="Denomination" value={detail.value?.text} />
                  <DetailRow label="Currency" value={detail.value?.currency?.full_name} />
                  <DetailRow label="Composition" value={detail.composition?.text} />
                  {detail.size && <DetailRow label="Diameter" value={`${detail.size} mm`} />}
                  {detail.weight && <DetailRow label="Weight" value={`${detail.weight} g`} />}
                  {detail.thickness && <DetailRow label="Thickness" value={`${detail.thickness} mm`} />}
                  <DetailRow label="Shape" value={detail.shape} />
                  <DetailRow label="Technique" value={detail.technique?.text} />
                  {detail.ruler && detail.ruler.length > 0 && (
                    <DetailRow label="Ruler" value={detail.ruler.map((r) => r.name).join(", ")} />
                  )}
                  {detail.demonetization?.is_demonetized && (
                    <DetailRow label="Status" value="Demonetized" />
                  )}
                </div>

                {/* Obverse / Reverse description */}
                {(detail.obverse?.description || detail.reverse?.description) && (
                  <div className="space-y-3">
                    {detail.obverse?.description && (
                      <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-1.5">Obverse</div>
                        <p className="text-xs text-[#a0a0b8] leading-relaxed">{detail.obverse.description}</p>
                        {detail.obverse.lettering && (
                          <p className="text-[10px] mt-1.5 font-mono" style={{ color: "#4a4a60" }}>
                            {detail.obverse.lettering.replace(/\r\n/g, " · ")}
                          </p>
                        )}
                      </div>
                    )}
                    {detail.reverse?.description && (
                      <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-1.5">Reverse</div>
                        <p className="text-xs text-[#a0a0b8] leading-relaxed">{detail.reverse.description}</p>
                        {detail.reverse.lettering && (
                          <p className="text-[10px] mt-1.5 font-mono" style={{ color: "#4a4a60" }}>
                            {detail.reverse.lettering.replace(/\r\n/g, " · ")}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Tags */}
                {detail.tags && detail.tags.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Tag className="size-3 text-[#8888a0]" />
                      <span className="text-xs text-[#8888a0] font-medium">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {detail.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md"
                          style={{ background: "#1e1e2a", color: "#8888a0", border: "1px solid #2a2a38" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related types */}
                {detail.related_types && detail.related_types.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2">Related Types</div>
                    <div className="space-y-1">
                      {detail.related_types.map((r) => (
                        <div key={r.id} className="flex items-center justify-between px-3 py-2 rounded-lg text-xs"
                          style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                          <span className="text-[#a0a0b8]">{r.title}</span>
                          <span className="text-[#4a4a60] capitalize">{r.category}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer link */}
                <a href={detail.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-colors"
                  style={{ background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.25)", color: "#d4af37" }}>
                  <ExternalLink className="size-4" />
                  View full entry on Numista
                </a>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
