import { useState } from "react";
import { Download } from "lucide-react";

export default function BusinessCardButton({ className, children }) {
  const [status, setStatus] = useState("idle");

  const download = async () => {
    setStatus("busy");
    try {
      // Loaded on demand so the QR library stays out of the main bundle.
      const { downloadBusinessCard } = await import("../businessCard");
      await downloadBusinessCard();
      setStatus("idle");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <button onClick={download} disabled={status === "busy"} className={`${className} disabled:opacity-60`}>
      <Download size={16} aria-hidden="true" /> {status === "error" ? "Failed, try again" : children}
    </button>
  );
}
