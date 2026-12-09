/** Kenarın yazdığı dg_ja4 çerezini snippet görmeden önce window.__DG_JA4 yapar. */
export function Ja4Inject() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html:
          "(function(){var m=document.cookie.match(/(?:^|; )dg_ja4=([^;]*)/);if(!m)return;var v=decodeURIComponent(m[1]);if(/^t1[23][a-z0-9_]{8,80}$/i.test(v))window.__DG_JA4=v;})();",
      }}
    />
  );
}
