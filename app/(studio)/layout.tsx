export const metadata = {
  title: "Sveznalica Studio",
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
