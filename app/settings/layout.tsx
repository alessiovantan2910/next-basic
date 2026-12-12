export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex" }}>
      <aside>設定メニュー</aside>
      <section>{children}</section>
    </div>
  );
}