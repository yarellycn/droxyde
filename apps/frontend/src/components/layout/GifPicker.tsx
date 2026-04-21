"use client"

import { useState } from "react";

interface GifPickerProps {
    onSelect: (gifUrk: string) => void;
    onClose: () => void;
}

export default function GifPicker({ onSelect, onClose }: GifPickerProps ) {
    const [query, setQuery] = useState("");
    const [gifs, setGifs] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [hasNext, setHasNext] = useState(false);
}