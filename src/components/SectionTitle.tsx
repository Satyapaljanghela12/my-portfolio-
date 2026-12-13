export default function SectionTitle({ children, accent }: { children: React.ReactNode; accent?: string }) {
  return (
    <h2 className="bounding section-title">
      <span>{children}{accent && <> <mark>{accent}</mark></>}</span>
    </h2>
  );
}
