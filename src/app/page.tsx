import AccessibilityToolbar from "@/components/AccessibilityToolbar";

export default function Home() {
	return (
		<>
		<AccessibilityToolbar />
		
		<header className="p-4 border-b">
			<h1 className="text-xl font-semibold">A11y Playground</h1>
			<p className="text-sm text-gray-600">
				Latihan fitur aksesibilitas: font size, kontras, keyboard, dan screen reader.
			</p>
		</header>

		<main id="main-content" className="p-6 space-y-6">
			<section className="space-y-3">
				<h2 className="text-lg font-semibold">Demo Konten</h2>
				<p>
					Ini contoh teks untuk uji pembesaran font, kontras, dan readability.
				</p>

				<div className="flex gap-3">
					<button className="px-4 py-2 rounded border">Tombol A</button>
					<button className="px-4 py-2 rounded border">Tombol B</button>
				</div>
			</section>

			<section className="space-y-3">
				<h2 className="text-lg font-semibold">Demo Form</h2>
				<label className="block space-y-1">
					<span className="text-sm">Nama</span>
					<input className="border rounded px-3 py-2 w-full" placeholder="Ketik namamu" />
				</label>
			</section>
		</main>
		</>
	);
}