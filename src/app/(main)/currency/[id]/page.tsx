"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, Heart, Plus, Share2, ExternalLink,
  CheckCircle2, Coins, FileText, Ruler, Weight, Tag,
} from "lucide-react";
import { toast } from "sonner";
import type { NumistaTypeDetail } from "@/types/numista";
import type { ConditionGrade } from "@/types";
import { CONDITION_GRADES, CONDITION_LABELS } from "@/lib/constants";
import { formatValue } from "@/lib/formatters";
import { useCollection } from "@/hooks/useCollection";
import { useWishlist } from "@/hooks/useWishlist";
import { AddToCollectionDialog } from "@/components/collection/AddToCollectionDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageTransition } from "@/components/layout/PageTransition";

function SpecRow({ label, value }: { label: string; value?: string | number | null }) {
  if (!value && value !== 0) return null;
  return (
    <div className="grid grid-cols-2 gap-2 py-2.5" style={{ borderBottom: "1px solid #1a1a22" }}>
      <span className="text-xs text-[#8888a0]">{label}</span>
      <span className="text-xs text-[#f0f0f5] text-right">{value}</span>
    </div>
  );
}

export default function CurrencyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const numistaId = parseInt(id, 10);
  const router = useRouter();

  const [detail, setDetail] = useState<NumistaTypeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState<ConditionGrade>("VF");
  const [dialogOpen, setDialogOpen] = useState(false);

  const { isInCollection, getEntry, removeFromCollection } = useCollection();
  const { isInWishlist, addToWishlist, removeFromWishlist, getWishlistEntry } = useWishlist();

  useEffect(() => {
    if (isNaN(numistaId)) { setNotFound(true); setLoading(false); return; }
    fetch(`/api/numista/types/${numistaId}`)
      .then((r) => { if (!r.ok) throw new Error("not found"); return r.json(); })
      .then((data: NumistaTypeDetail) => { setDetail(data); setLoading(false); })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [numistaId]);

  const inCollection = detail ? isInCollection(detail.id) : false;
  const collectionEntry = detail ? getEntry(detail.id) : undefined;
  const inWishlist = detail ? isInWishlist(detail.id) : false;

  const yearRange = detail
    ? (detail.min_year && detail.max_year
        ? detail.min_year === detail.max_year ? String(detail.min_year) : `${detail.min_year}–${detail.max_year}`
        : detail.min_year ? String(detail.min_year) : "—")
    : "";

  const handleWishlistToggle = () => {
    if (!detail) return;
    if (inWishlist) {
      const entry = getWishlistEntry(detail.id);
      if (entry) removeFromWishlist(entry.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(detail, { targetCondition: selectedCondition, priority: "medium" });
      toast.success("Added to wishlist");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-full border-2 border-[#d4af37] border-t-transparent animate-spin" />
          <span className="text-sm text-[#8888a0]">Loading from Numista…</span>
        </div>
      </div>
    );
  }

  if (notFound || !detail) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <div className="text-center">
          <p className="text-[#f0f0f5] font-semibold mb-2">Item not found</p>
          <button onClick={() => router.back()} className="text-sm text-[#d4af37] hover:underline">Go back</button>
        </div>
      </div>
    );
  }

  const isBanknote = detail.category === "banknote";
  const hasObverse = !!detail.obverse?.picture || !!detail.obverse?.thumbnail;
  const hasReverse = !!detail.reverse?.picture || !!detail.reverse?.thumbnail;

  return (
    <PageTransition>
      <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
        {/* Hero */}
        <div className="relative w-full overflow-hidden" style={{ height: "280px", background: "#0f0f14" }}>
          {/* Blurred background */}
          {hasObverse && (
            <div className="absolute inset-0 opacity-15">
              <Image src={detail.obverse!.picture ?? detail.obverse!.thumbnail!} alt="" fill className="object-cover blur-2xl scale-110" />
            </div>
          )}

          <div className="absolute top-4 left-4 z-10">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-xl transition-colors"
              style={{ background: "rgba(10,10,15,0.8)", border: "1px solid #1e1e2a", color: "#8888a0" }}
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
          </div>

          {/* Coin images */}
          <div className="absolute inset-0 flex items-center justify-center gap-4">
            {hasObverse && (
              <motion.div
                whileHover={{ scale: 1.05, rotate: isBanknote ? 0 : 2 }}
                transition={{ duration: 0.3 }}
                className="relative"
                style={{ filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.7))" }}
              >
                <div
                  className={`relative overflow-hidden ${isBanknote ? "rounded-lg" : "rounded-full"}`}
                  style={{ width: isBanknote ? 220 : 160, height: isBanknote ? 120 : 160 }}
                >
                  <Image
                    src={detail.obverse!.picture ?? detail.obverse!.thumbnail!}
                    alt="Obverse"
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>
            )}
            {hasReverse && !isBanknote && (
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ duration: 0.3 }}
                className="relative"
                style={{ filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.7))" }}
              >
                <div className="relative rounded-full overflow-hidden" style={{ width: 140, height: 140 }}>
                  <Image src={detail.reverse!.picture ?? detail.reverse!.thumbnail!} alt="Reverse" fill className="object-contain" />
                </div>
              </motion.div>
            )}
            {!hasObverse && (
              <div className="flex items-center justify-center" style={{ width: 160, height: 160, background: "#141419", borderRadius: "50%" }}>
                {isBanknote ? <FileText className="size-14 text-[#2a2a38]" /> : <Coins className="size-14 text-[#2a2a38]" />}
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent, #0a0a0f)" }} />
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#8888a0] mb-4">
            <Link href="/" className="hover:text-[#f0f0f5] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/search" className="hover:text-[#f0f0f5] transition-colors">Catalog</Link>
            <span>/</span>
            <Link href={`/search?q=${encodeURIComponent(detail.issuer.name)}`} className="hover:text-[#f0f0f5] transition-colors">{detail.issuer.name}</Link>
            <span>/</span>
            <span className="text-[#f0f0f5] truncate">{detail.title}</span>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left: info */}
            <div className="lg:col-span-3 space-y-4">
              {/* Title */}
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium capitalize"
                    style={{ background: isBanknote ? "rgba(59,130,246,0.12)" : "rgba(212,175,55,0.10)", color: isBanknote ? "#3b82f6" : "#d4af37", border: `1px solid ${isBanknote ? "rgba(59,130,246,0.25)" : "rgba(212,175,55,0.25)"}` }}>
                    {detail.category}
                  </span>
                  {detail.object_type && (
                    <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "#1e1e2a", color: "#8888a0", border: "1px solid #2a2a38" }}>
                      {detail.object_type.name}
                    </span>
                  )}
                  {detail.demonetization?.is_demonetized && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(239,68,68,0.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.25)" }}>
                      Demonetized
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#f0f0f5] mb-1">{detail.title}</h1>
                <div className="flex items-center gap-2 text-[#8888a0]">
                  <span>{detail.issuer.name}</span>
                  {yearRange !== "—" && <><span>·</span><span>{yearRange}</span></>}
                  {detail.value?.text && <><span>·</span><span>{detail.value.text}</span></>}
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview">
                <TabsList className="w-full" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                  <TabsTrigger value="overview" className="flex-1 text-xs">Overview</TabsTrigger>
                  <TabsTrigger value="specs" className="flex-1 text-xs">Specifications</TabsTrigger>
                  {(detail.obverse?.description || detail.reverse?.description) && (
                    <TabsTrigger value="design" className="flex-1 text-xs">Design</TabsTrigger>
                  )}
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  {detail.ruler && detail.ruler.length > 0 && (
                    <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                      <div className="text-xs text-[#8888a0] mb-1">Ruler / Authority</div>
                      <div className="text-sm font-medium text-[#f0f0f5]">
                        {detail.ruler.map((r) => r.name).join(", ")}
                      </div>
                    </div>
                  )}

                  {detail.value?.currency && (
                    <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                      <div className="text-xs text-[#8888a0] mb-1">Currency system</div>
                      <div className="text-sm font-medium text-[#f0f0f5]">{detail.value.currency.full_name}</div>
                    </div>
                  )}

                  {detail.tags && detail.tags.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Tag className="size-3 text-[#8888a0]" />
                        <span className="text-xs text-[#8888a0] font-medium uppercase tracking-wider">Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {detail.tags.map((tag) => (
                          <Link
                            key={tag}
                            href={`/search?q=${encodeURIComponent(tag)}`}
                            className="text-xs px-2.5 py-1 rounded-full transition-colors hover:text-[#d4af37] hover:border-[#d4af3760]"
                            style={{ background: "#1a1a22", border: "1px solid #2a2a38", color: "#8888a0" }}
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {detail.related_types && detail.related_types.length > 0 && (
                    <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2">Related Types</div>
                      <div className="space-y-1">
                        {detail.related_types.map((r) => (
                          <Link key={r.id} href={`/currency/${r.id}`}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-[#1e1e2a] transition-colors"
                            style={{ border: "1px solid #1e1e2a" }}>
                            <span className="text-[#a0a0b8]">{r.title}</span>
                            <span className="text-[#d4af37] text-[10px]">→</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="specs" className="mt-4">
                  <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                    <SpecRow label="Composition" value={detail.composition?.text} />
                    {detail.size && <SpecRow label="Diameter" value={`${detail.size} mm`} />}
                    {detail.weight && <SpecRow label="Weight" value={`${detail.weight} g`} />}
                    {detail.thickness && <SpecRow label="Thickness" value={`${detail.thickness} mm`} />}
                    <SpecRow label="Shape" value={detail.shape} />
                    <SpecRow label="Technique" value={detail.technique?.text} />
                    {detail.ruler && <SpecRow label="Ruler" value={detail.ruler.map((r) => r.name).join(", ")} />}
                    <SpecRow label="Denomination" value={detail.value?.text} />
                    <SpecRow label="Currency" value={detail.value?.currency?.full_name} />
                  </div>
                </TabsContent>

                {(detail.obverse?.description || detail.reverse?.description) && (
                  <TabsContent value="design" className="mt-4 space-y-4">
                    {detail.obverse?.description && (
                      <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2">Obverse</div>
                        <p className="text-sm text-[#c0c0d0] leading-relaxed">{detail.obverse.description}</p>
                        {detail.obverse.lettering && (
                          <p className="text-[10px] mt-2 font-mono text-[#4a4a60]">{detail.obverse.lettering.replace(/\r\n/g, " · ")}</p>
                        )}
                        {detail.obverse.picture_copyright && (
                          <p className="text-[9px] mt-2 text-[#3a3a50]">© {detail.obverse.picture_copyright} · {detail.obverse.picture_license_name}</p>
                        )}
                      </div>
                    )}
                    {detail.reverse?.description && (
                      <div className="rounded-xl p-4" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#8888a0] mb-2">Reverse</div>
                        <p className="text-sm text-[#c0c0d0] leading-relaxed">{detail.reverse.description}</p>
                        {detail.reverse.lettering && (
                          <p className="text-[10px] mt-2 font-mono text-[#4a4a60]">{detail.reverse.lettering.replace(/\r\n/g, " · ")}</p>
                        )}
                      </div>
                    )}
                  </TabsContent>
                )}
              </Tabs>
            </div>

            {/* Right: action card */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-2xl p-5 sticky top-20" style={{ background: "#141419", border: "1px solid #1e1e2a" }}>
                {/* Condition selector */}
                <div className="mb-4">
                  <div className="text-xs text-[#8888a0] mb-2">Condition grade</div>
                  <div className="flex flex-wrap gap-1">
                    {CONDITION_GRADES.map((grade) => (
                      <button
                        key={grade}
                        onClick={() => setSelectedCondition(grade)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                        style={{
                          background: selectedCondition === grade ? "rgba(212,175,55,0.15)" : "#1e1e2a",
                          border: `1px solid ${selectedCondition === grade ? "rgba(212,175,55,0.4)" : "#2a2a38"}`,
                          color: selectedCondition === grade ? "#d4af37" : "#8888a0",
                        }}
                      >
                        {grade}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-[#4a4a60] mt-1.5">{CONDITION_LABELS[selectedCondition]}</p>
                </div>

                {/* Collection purchase price if in collection */}
                {inCollection && collectionEntry && (
                  <div className="mb-4 p-3 rounded-xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)" }}>
                    <div className="text-xs text-[#d4af37] font-medium mb-1">In your collection</div>
                    <div className="text-xs text-[#8888a0]">
                      {collectionEntry.condition} · Qty {collectionEntry.quantity}
                      {collectionEntry.purchasePrice && (
                        <span> · Paid {formatValue(collectionEntry.purchasePrice)}</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="h-px mb-4" style={{ background: "#1e1e2a" }} />

                {/* Action buttons */}
                <div className="space-y-2">
                  {inCollection ? (
                    <div className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                      style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", color: "#4ade80" }}>
                      <CheckCircle2 className="size-4" />
                      In Your Collection
                    </div>
                  ) : (
                    <button
                      onClick={() => setDialogOpen(true)}
                      className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                      style={{ background: "#d4af37", color: "#0a0a0f" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e8c84a"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#d4af37"; }}
                    >
                      <Plus className="size-4" />
                      Add to Collection
                    </button>
                  )}

                  <button
                    onClick={handleWishlistToggle}
                    className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    style={{
                      background: "transparent",
                      border: `1px solid ${inWishlist ? "rgba(239,68,68,0.4)" : "#1e1e2a"}`,
                      color: inWishlist ? "#f87171" : "#8888a0",
                    }}
                  >
                    <Heart className={`size-4 ${inWishlist ? "fill-current" : ""}`} />
                    {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                  </button>

                  <a
                    href={detail.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors text-[#8888a0] hover:text-[#d4af37]"
                    style={{ border: "1px solid #1e1e2a" }}
                  >
                    <ExternalLink className="size-3.5" />
                    View on Numista
                  </a>

                  <button
                    className="w-full py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors text-[#8888a0] hover:text-[#f0f0f5]"
                    onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success("Link copied"); }}
                  >
                    <Share2 className="size-3.5" />
                    Share
                  </button>
                </div>

                {/* Quick specs */}
                {(detail.size || detail.weight || detail.composition) && (
                  <div className="mt-4 pt-4 space-y-2" style={{ borderTop: "1px solid #1e1e2a" }}>
                    {detail.composition?.text && (
                      <div>
                        <div className="text-[10px] text-[#8888a0]">Composition</div>
                        <div className="text-xs font-medium text-[#f0f0f5] leading-tight">{detail.composition.text}</div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      {detail.size && (
                        <div>
                          <div className="text-[10px] text-[#8888a0]">Diameter</div>
                          <div className="text-xs font-medium text-[#f0f0f5]">{detail.size} mm</div>
                        </div>
                      )}
                      {detail.weight && (
                        <div>
                          <div className="text-[10px] text-[#8888a0]">Weight</div>
                          <div className="text-xs font-medium text-[#f0f0f5]">{detail.weight} g</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <AddToCollectionDialog
          detail={detail}
          defaultCondition={selectedCondition}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      </div>
    </PageTransition>
  );
}
