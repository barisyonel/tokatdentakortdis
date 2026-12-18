import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-head tall"><div className="wrap">
      <h1 className="display">Bu tuşun sesi çıkmıyor.</h1>
      <p className="lead">Aradığınız sayfa taşınmış veya hiç olmamış olabilir.</p>
      <Link className="btn btn-brass" href="/">Ana sayfaya dönün</Link>
    </div></div>
  );
}
