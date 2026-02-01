"use client"

import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { useMutation, useQuery } from "convex/react"
import { SongCard } from "../songs/song-card"
import { ScrollArea } from "../ui/scroll-area"
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core"
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { FaTrash } from "react-icons/fa"
import { useState, useEffect } from "react"

function SortableSongCard({ song }: { song: any }) {
    const { attributes, listeners, setNodeRef, transform, transition } =
        useSortable({ id: song._id })
    const deleteSong = useMutation(api.rooms.deleteSong)

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="flex items-center gap-4"
        >
            <SongCard song={song} />
            <button
                onClick={() => deleteSong({ queuedSongId: song._id })}
                className="text-white/50 hover:text-white"
            >
                <FaTrash />
            </button>
        </div>
    )
}

export function Queue({ roomId }: { roomId: Id<"rooms"> }) {
    const queue = useQuery(api.rooms.getQueue, {
        roomId,
        numItems: 100, // Fetch more items to allow reordering
    })
    const reorderQueue = useMutation(api.rooms.reorderQueue)
    const [items, setItems] = useState<any[]>([])

    useEffect(() => {
        if (queue) {
            setItems(queue)
        }
    }, [queue])

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    )

    function handleDragEnd(event: any) {
        const { active, over } = event

        if (active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((item) => item._id === active.id)
                const newIndex = items.findIndex((item) => item._id === over.id)
                const newItems = arrayMove(items, oldIndex, newIndex)

                reorderQueue({
                    roomId,
                    songIds: newItems.map((item) => item._id),
                })

                return newItems
            })
        }
    }

    return (
        <ScrollArea className="rounded-lg border border-white/20 bg-white/10 p-4 shadow-md backdrop-blur-lg">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={items.map((item) => item._id)}
                    strategy={verticalListSortingStrategy}
                >
                    <ul className="space-y-4">
                        {items && items.length > 0 ? (
                            items.map((song) => (
                                <li key={song._id}>
                                    <SortableSongCard song={song} />
                                </li>
                            ))
                        ) : (
                            <p className="text-center text-lg">
                                No songs in queue. Use the QR code to add some!
                            </p>
                        )}
                    </ul>
                </SortableContext>
            </DndContext>
        </ScrollArea>
    )
}
