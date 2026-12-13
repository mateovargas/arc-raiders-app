import { useEffect, useState } from "react"
import axios from "axios"

import Modal from "../../components/Modal/Modal"
import type { Arc } from "./types"

interface ArcDetailProps {
    arc: Arc
    onClose: () => void
}

type DetailState =
    | { status: "loading" }
    | { status: "error" }
    | { status: "loaded"; data: Arc }

// Parent should render this with key={arc.id} so each selection starts fresh in "loading"
const ArcDetail = ({ arc, onClose }: ArcDetailProps) => {
    const [detail, setDetail] = useState<DetailState>({ status: "loading" })

    useEffect(() => {
        const controller = new AbortController()
        axios
            .get<Arc>(`/api/ardb/arc/${encodeURIComponent(arc.id)}`, { signal: controller.signal })
            .then((res) => setDetail({ status: "loaded", data: res.data }))
            .catch((err) => {
                if (!axios.isCancel(err)) setDetail({ status: "error" })
            })
        return () => controller.abort()
    }, [arc.id])

    // Show what we already have from the list while the full record loads
    const data = detail.status === "loaded" ? detail.data : arc
    const updatedAt = data.updatedAt ? new Date(data.updatedAt) : null

    return (
        <Modal title={data.name} onClose={onClose}>
            {data.description && (
                <p className="mt-4 text-lg leading-relaxed text-arc-muted">{data.description}</p>
            )}

            {detail.status === "loading" && (
                <p className="mt-6 text-arc-muted">Loading details…</p>
            )}
            {detail.status === "error" && (
                <p className="mt-6 text-arc-red">Couldn't load details for this ARC. Try again later.</p>
            )}

            {updatedAt && !isNaN(updatedAt.getTime()) && (
                <p className="mt-8 text-sm text-arc-muted">
                    Last updated {updatedAt.toLocaleDateString()}
                </p>
            )}
        </Modal>
    )
}

export default ArcDetail
