import type { Metadata } from "next";
import { Suspense } from "react";
import { RoomView } from "./room-view";

export const metadata: Metadata = { title: "Resolve Hub" };

export default function RoomPage() {
  return (
    <Suspense>
      <RoomView />
    </Suspense>
  );
}
