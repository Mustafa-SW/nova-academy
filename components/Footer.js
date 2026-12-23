import { brand } from "@/data/nova";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {brand.name}</span>
        <span className="cheat">↑ ↑ ↓ ↓ ← → ← → B A</span>
        <span>Last Updated: {brand.updated}</span>
      </div>
    </footer>
  );
}
