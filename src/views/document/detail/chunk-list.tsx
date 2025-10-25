import { useState } from "react";
import Icons from "../../../constants/icons";
import ChunkDetail from "./chunk-detail";
import { PaginationCustom } from "../../../components/common";
import type { TChunkResponse } from "../../../api/chunk-api";
type ChunkListProps = {
  chunks: TChunkResponse[];
  total: number;
  page: number;
  size: number;
  onPageChange: (newPage: number) => void;
};

export default function ChunkList({
  chunks,
  total,
  page,
  size,
  onPageChange,
}: ChunkListProps) {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (key: string) => setOpen(open === key ? null : key);

  if (chunks.length === 0) {
    return (
      <div className="text-gray-400 text-sm italic">No chunks available</div>
    );
  }

  return (
    <>
      <div className="rounded-lg divide-y divide-gray-200">
        {chunks.map((chunk, idx) => (
          <div key={chunk.id}>
            <button
              onClick={() => toggle(`chunk-${idx}`)}
              className="w-full flex justify-between items-center px-4 py-2 text-left hover:bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-700 truncate">
                {`Chunk ${(page - 1) * size + idx + 1} - ${chunk.content} `}
              </span>
              <Icons.IoChevronDown
                className={`w-5 h-5 transform transition-transform ${
                  open === `chunk-${idx}` ? "rotate-180" : ""
                }`}
              />
            </button>
            {open === `chunk-${idx}` && (
              <div className={`px-4 py-3 bg-gray-50`}>
                <ChunkDetail chunkId={chunk.id} />
              </div>
            )}
          </div>
        ))}
      </div>
      <PaginationCustom
        page={page}
        size={size}
        total={total}
        onPageChange={onPageChange}
      />
    </>
  );
}
