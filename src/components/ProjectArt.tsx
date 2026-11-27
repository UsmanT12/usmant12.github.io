import type { Project } from '../data';

// Small illustrative diagrams, adapted from the supplied design reference.
// These are decorative, rather than screenshots or experimental results.
export default function ProjectArt({ kind }: { kind: Project['illustration'] }) {
  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 400 190" fill="none" focusable="false">
        {kind === 'pose' ? (
          <>
            <rect x="45" y="20" width="310" height="150" rx="6" fill="#f8fbff" stroke="#b0c7e3" />
            <g stroke="#b8cbe5" strokeWidth="1.4">
              <path d="M200 20V170M45 65H112V125H45M355 65H288V125H355" />
              <circle cx="200" cy="95" r="35" />
            </g>
            <g stroke="#306ab0" strokeWidth="3" strokeLinecap="round">
              <circle cx="130" cy="55" r="9" />
              <path d="M130 64L135 100 112 139M135 100L158 136M132 75L110 93M132 75L155 61" />
              <circle cx="258" cy="66" r="9" />
              <path d="M258 75L252 108 231 145M252 108L278 140M255 85L281 92M255 85L231 66" />
            </g>
            <g stroke="#6395d3" strokeDasharray="4 3">
              <rect x="97" y="39" width="71" height="109" />
              <rect x="220" y="49" width="69" height="103" />
            </g>
          </>
        ) : null}
        {kind === 'interview' ? (
          <>
            <rect x="50" y="18" width="300" height="153" rx="8" fill="white" stroke="#b4cbe7" />
            <path d="M50 46H350" stroke="#dce6f3" />
            <g fill="#a2b7d1"><circle cx="65" cy="32" r="3" /><circle cx="76" cy="32" r="3" /><circle cx="87" cy="32" r="3" /></g>
            <rect x="68" y="61" width="179" height="34" rx="5" fill="#e7f0fc" />
            <rect x="164" y="107" width="168" height="32" rx="5" fill="#d4e5fa" />
            <path d="M81 73H226M81 83H185M177 119H315M177 129H263" stroke="#7399c6" strokeWidth="3" strokeLinecap="round" />
            <rect x="68" y="149" width="264" height="11" rx="4" fill="#f0f3f8" />
          </>
        ) : null}
        {kind === 'stats' ? (
          <>
            <rect x="53" y="20" width="294" height="150" rx="6" fill="white" stroke="#bfd0e4" />
            <path d="M78 50H325M78 75H325M78 100H325M78 125H325M78 150H325M78 40V150" stroke="#dce6f2" />
            <path d="M78 131L107 110 140 121 170 75 200 88 230 56 260 76 292 45 325 52" stroke="#3671b9" strokeWidth="3" />
            <path d="M78 140L107 129 140 134 170 100 200 110 230 88 260 96 292 72 325 79" stroke="#9bb9e0" strokeWidth="2" />
            <g fill="#3671b9"><circle cx="170" cy="75" r="4" /><circle cx="230" cy="56" r="4" /><circle cx="292" cy="45" r="4" /></g>
          </>
        ) : null}
        {kind === 'eeg' ? (
          <>
            <rect x="35" y="25" width="330" height="140" rx="6" fill="#f8fbff" stroke="#b7cbe6" />
            <path d="M48 58H352M48 95H352M48 132H352" stroke="#dbe5f2" />
            <g stroke="#3975b7" strokeWidth="1.7">
              <path d="M48 58L64 58 71 44 80 69 91 48 100 59 116 59 124 40 132 78 143 51 155 58 170 56 183 66 196 48 207 62 220 58 232 41 240 79 254 53 265 58 278 58 289 45 300 72 312 55 326 59 338 54 352 58" />
              <path d="M48 95L65 97 80 88 94 102 108 91 125 98 139 87 152 108 170 84 188 98 205 96 220 105 236 88 249 103 266 90 282 99 300 86 318 103 335 94 352 95" />
              <path d="M48 132L64 130 78 140 94 121 110 134 127 128 143 143 160 117 176 135 192 130 209 141 224 121 241 135 258 130 274 140 290 124 306 133 323 129 339 135 352 132" />
            </g>
          </>
        ) : null}
      </svg>
    </div>
  );
}
