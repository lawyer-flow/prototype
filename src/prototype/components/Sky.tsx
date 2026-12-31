export function Sky() {
  return (
    <svg
      aria-hidden="true"
      className="sky"
      viewBox="0 0 360 102"
      preserveAspectRatio="xMidYMax slice"
    >
      <g
        stroke="currentColor"
        strokeWidth=".92"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      >
        <path
          opacity=".6"
          d="M0 56 18 51 24 52 42 45 63 48 89 41 110 46 132 42 171 58 205 50 231 63 251 58 270 59 320 46 332 47 360 39M0 65 18 61 39 64 68 56 84 54 110 58 144 54 161 56 184 64 226 70 254 62 278 63 296 56 324 57 360 48"
        />
        <g opacity=".8">
          <path d="M25 29h32m-23-4h33M138 31h29m-36 4h27m-62-14h14m-8-4h23M263 29h24m-17-4h30M323 32h24m-17-4h13" />
        </g>
        <g className="sun" stroke="none">
          <circle cx="69" cy="33" r="18" fill="var(--gold)" opacity=".12" />
          <circle className="sol" cx="69" cy="33" r="12" fill="var(--gold)" />
          <path className="luna" fill="var(--gold)" d="M75 22a12 12 0 1 0 6 16A11 11 0 0 1 75 22" />
        </g>
        <path
          className="stars"
          stroke="var(--gold)"
          d="M18 37h3m-1.5-1.5v3M271 13h3m-1.5-1.5v3M133 18h2m-1-1v2M316 46h2m-1-1v2M160 9h.4M255 35h.4M349 11h.4M287 41h.4M36 8h.4"
        />
        <path d="M96 35q4-1 6 2 2-4 6-4m-25-20q3-1 5 2 1-3 5-3m156 26q3-1 5 2 1-3 5-3" />
        <g fill="var(--day-panel)">
          <path d="M-3 106V72h10V106M-3 75h10" />
          <path opacity=".76" d="M0 78v1.7 M0 83v1.7 M0 88v1.7 M0 93v1.7 M0 98v1.7" />
          <path opacity=".76" d="M4 78v1.7 M4 83v1.7 M4 88v1.7 M4 93v1.7 M4 98v1.7" />
          <path d="M7 106V65h13V106M7 68h13" />
          <path d="M10 65v-4h4v4" />
          <path
            opacity=".76"
            d="M10 71v1.7 M10 76v1.7 M10 81v1.7 M10 86v1.7 M10 91v1.7 M10 96v1.7 M10 101v1.7"
          />
          <path
            opacity=".76"
            d="M14 71v1.7 M14 76v1.7 M14 81v1.7 M14 86v1.7 M14 91v1.7 M14 96v1.7 M14 101v1.7"
          />
          <path
            opacity=".76"
            d="M18 71v1.7 M18 76v1.7 M18 81v1.7 M18 86v1.7 M18 91v1.7 M18 96v1.7 M18 101v1.7"
          />
          <path d="M20 106V64h19V106M20 67h19" />
          <path d="M23 64v-4h4v4" />
          <path
            opacity=".76"
            d="M23 70v1.7 M23 75v1.7 M23 80v1.7 M23 85v1.7 M23 90v1.7 M23 95v1.7 M23 100v1.7"
          />
          <path
            opacity=".76"
            d="M27 70v1.7 M27 75v1.7 M27 80v1.7 M27 85v1.7 M27 90v1.7 M27 95v1.7 M27 100v1.7"
          />
          <path
            opacity=".76"
            d="M31 70v1.7 M31 75v1.7 M31 80v1.7 M31 85v1.7 M31 90v1.7 M31 95v1.7 M31 100v1.7"
          />
          <path
            opacity=".76"
            d="M35 70v1.7 M35 75v1.7 M35 80v1.7 M35 85v1.7 M35 90v1.7 M35 95v1.7 M35 100v1.7"
          />
          <path d="M39 106V71h12V106M39 74h12" />
          <path d="M42 71v-4h4v4" />
          <path opacity=".76" d="M42 77v1.7 M42 82v1.7 M42 87v1.7 M42 92v1.7 M42 97v1.7" />
          <path opacity=".76" d="M46 77v1.7 M46 82v1.7 M46 87v1.7 M46 92v1.7 M46 97v1.7" />
          <path d="M51 106V66h15V106M51 69h15" />
          <path
            opacity=".76"
            d="M54 72v1.7 M54 77v1.7 M54 82v1.7 M54 87v1.7 M54 92v1.7 M54 97v1.7"
          />
          <path
            opacity=".76"
            d="M58 72v1.7 M58 77v1.7 M58 82v1.7 M58 87v1.7 M58 92v1.7 M58 97v1.7"
          />
          <path
            opacity=".76"
            d="M62 72v1.7 M62 77v1.7 M62 82v1.7 M62 87v1.7 M62 92v1.7 M62 97v1.7"
          />
          <path d="M66 106V71h8V106M66 74h8" />
          <path d="M69 71v-4h4v4" />
          <path opacity=".76" d="M69 77v1.7 M69 82v1.7 M69 87v1.7 M69 92v1.7 M69 97v1.7" />
          <path d="M74 106V72h22V106M74 75h22" />
          <path opacity=".76" d="M77 78v1.7 M77 83v1.7 M77 88v1.7 M77 93v1.7 M77 98v1.7" />
          <path opacity=".76" d="M81 78v1.7 M81 83v1.7 M81 88v1.7 M81 93v1.7 M81 98v1.7" />
          <path opacity=".76" d="M85 78v1.7 M85 83v1.7 M85 88v1.7 M85 93v1.7 M85 98v1.7" />
          <path opacity=".76" d="M89 78v1.7 M89 83v1.7 M89 88v1.7 M89 93v1.7 M89 98v1.7" />
          <path opacity=".76" d="M93 78v1.7 M93 83v1.7 M93 88v1.7 M93 93v1.7 M93 98v1.7" />
          <path d="M96 106V72h10V106M96 75h10" />
          <path opacity=".76" d="M99 78v1.7 M99 83v1.7 M99 88v1.7 M99 93v1.7 M99 98v1.7" />
          <path opacity=".76" d="M103 78v1.7 M103 83v1.7 M103 88v1.7 M103 93v1.7 M103 98v1.7" />
          <path d="M106 106V71h18V106M106 74h18" />
          <path opacity=".76" d="M109 77v1.7 M109 82v1.7 M109 87v1.7 M109 92v1.7 M109 97v1.7" />
          <path opacity=".76" d="M113 77v1.7 M113 82v1.7 M113 87v1.7 M113 92v1.7 M113 97v1.7" />
          <path opacity=".76" d="M117 77v1.7 M117 82v1.7 M117 87v1.7 M117 92v1.7 M117 97v1.7" />
          <path opacity=".76" d="M121 77v1.7 M121 82v1.7 M121 87v1.7 M121 92v1.7 M121 97v1.7" />
          <path d="M124 106V74h21V106M124 77h21" />
          <path opacity=".76" d="M127 80v1.7 M127 85v1.7 M127 90v1.7 M127 95v1.7 M127 100v1.7" />
          <path opacity=".76" d="M131 80v1.7 M131 85v1.7 M131 90v1.7 M131 95v1.7 M131 100v1.7" />
          <path opacity=".76" d="M135 80v1.7 M135 85v1.7 M135 90v1.7 M135 95v1.7 M135 100v1.7" />
          <path opacity=".76" d="M139 80v1.7 M139 85v1.7 M139 90v1.7 M139 95v1.7 M139 100v1.7" />
          <path opacity=".76" d="M143 80v1.7 M143 85v1.7 M143 90v1.7 M143 95v1.7 M143 100v1.7" />
          <path d="M145 106V65h19V106M145 68h19" />
          <path
            opacity=".76"
            d="M148 71v1.7 M148 76v1.7 M148 81v1.7 M148 86v1.7 M148 91v1.7 M148 96v1.7 M148 101v1.7"
          />
          <path
            opacity=".76"
            d="M152 71v1.7 M152 76v1.7 M152 81v1.7 M152 86v1.7 M152 91v1.7 M152 96v1.7 M152 101v1.7"
          />
          <path
            opacity=".76"
            d="M156 71v1.7 M156 76v1.7 M156 81v1.7 M156 86v1.7 M156 91v1.7 M156 96v1.7 M156 101v1.7"
          />
          <path
            opacity=".76"
            d="M160 71v1.7 M160 76v1.7 M160 81v1.7 M160 86v1.7 M160 91v1.7 M160 96v1.7 M160 101v1.7"
          />
          <path d="M164 106V70h23V106M164 73h23" />
          <path
            opacity=".76"
            d="M167 76v1.7 M167 81v1.7 M167 86v1.7 M167 91v1.7 M167 96v1.7 M167 101v1.7"
          />
          <path
            opacity=".76"
            d="M171 76v1.7 M171 81v1.7 M171 86v1.7 M171 91v1.7 M171 96v1.7 M171 101v1.7"
          />
          <path
            opacity=".76"
            d="M175 76v1.7 M175 81v1.7 M175 86v1.7 M175 91v1.7 M175 96v1.7 M175 101v1.7"
          />
          <path
            opacity=".76"
            d="M179 76v1.7 M179 81v1.7 M179 86v1.7 M179 91v1.7 M179 96v1.7 M179 101v1.7"
          />
          <path
            opacity=".76"
            d="M183 76v1.7 M183 81v1.7 M183 86v1.7 M183 91v1.7 M183 96v1.7 M183 101v1.7"
          />
          <path d="M187 106V71h23V106M187 74h23" />
          <path opacity=".76" d="M190 77v1.7 M190 82v1.7 M190 87v1.7 M190 92v1.7 M190 97v1.7" />
          <path opacity=".76" d="M194 77v1.7 M194 82v1.7 M194 87v1.7 M194 92v1.7 M194 97v1.7" />
          <path opacity=".76" d="M198 77v1.7 M198 82v1.7 M198 87v1.7 M198 92v1.7 M198 97v1.7" />
          <path opacity=".76" d="M202 77v1.7 M202 82v1.7 M202 87v1.7 M202 92v1.7 M202 97v1.7" />
          <path opacity=".76" d="M206 77v1.7 M206 82v1.7 M206 87v1.7 M206 92v1.7 M206 97v1.7" />
          <path d="M210 106V74h21V106M210 77h21" />
          <path d="M213 74v-4h4v4" />
          <path opacity=".76" d="M213 80v1.7 M213 85v1.7 M213 90v1.7 M213 95v1.7 M213 100v1.7" />
          <path opacity=".76" d="M217 80v1.7 M217 85v1.7 M217 90v1.7 M217 95v1.7 M217 100v1.7" />
          <path opacity=".76" d="M221 80v1.7 M221 85v1.7 M221 90v1.7 M221 95v1.7 M221 100v1.7" />
          <path opacity=".76" d="M225 80v1.7 M225 85v1.7 M225 90v1.7 M225 95v1.7 M225 100v1.7" />
          <path opacity=".76" d="M229 80v1.7 M229 85v1.7 M229 90v1.7 M229 95v1.7 M229 100v1.7" />
          <path d="M231 106V62h18V106M231 65h18" />
          <path
            opacity=".76"
            d="M234 68v1.7 M234 73v1.7 M234 78v1.7 M234 83v1.7 M234 88v1.7 M234 93v1.7 M234 98v1.7"
          />
          <path
            opacity=".76"
            d="M238 68v1.7 M238 73v1.7 M238 78v1.7 M238 83v1.7 M238 88v1.7 M238 93v1.7 M238 98v1.7"
          />
          <path
            opacity=".76"
            d="M242 68v1.7 M242 73v1.7 M242 78v1.7 M242 83v1.7 M242 88v1.7 M242 93v1.7 M242 98v1.7"
          />
          <path
            opacity=".76"
            d="M246 68v1.7 M246 73v1.7 M246 78v1.7 M246 83v1.7 M246 88v1.7 M246 93v1.7 M246 98v1.7"
          />
          <path d="M249 106V60h14V106M249 63h14" />
          <path
            opacity=".76"
            d="M252 66v1.7 M252 71v1.7 M252 76v1.7 M252 81v1.7 M252 86v1.7 M252 91v1.7 M252 96v1.7 M252 101v1.7"
          />
          <path
            opacity=".76"
            d="M256 66v1.7 M256 71v1.7 M256 76v1.7 M256 81v1.7 M256 86v1.7 M256 91v1.7 M256 96v1.7 M256 101v1.7"
          />
          <path
            opacity=".76"
            d="M260 66v1.7 M260 71v1.7 M260 76v1.7 M260 81v1.7 M260 86v1.7 M260 91v1.7 M260 96v1.7 M260 101v1.7"
          />
          <path d="M263 106V60h21V106M263 63h21" />
          <path
            opacity=".76"
            d="M266 66v1.7 M266 71v1.7 M266 76v1.7 M266 81v1.7 M266 86v1.7 M266 91v1.7 M266 96v1.7 M266 101v1.7"
          />
          <path
            opacity=".76"
            d="M270 66v1.7 M270 71v1.7 M270 76v1.7 M270 81v1.7 M270 86v1.7 M270 91v1.7 M270 96v1.7 M270 101v1.7"
          />
          <path
            opacity=".76"
            d="M274 66v1.7 M274 71v1.7 M274 76v1.7 M274 81v1.7 M274 86v1.7 M274 91v1.7 M274 96v1.7 M274 101v1.7"
          />
          <path
            opacity=".76"
            d="M278 66v1.7 M278 71v1.7 M278 76v1.7 M278 81v1.7 M278 86v1.7 M278 91v1.7 M278 96v1.7 M278 101v1.7"
          />
          <path
            opacity=".76"
            d="M282 66v1.7 M282 71v1.7 M282 76v1.7 M282 81v1.7 M282 86v1.7 M282 91v1.7 M282 96v1.7 M282 101v1.7"
          />
          <path d="M284 106V64h12V106M284 67h12" />
          <path
            opacity=".76"
            d="M287 70v1.7 M287 75v1.7 M287 80v1.7 M287 85v1.7 M287 90v1.7 M287 95v1.7 M287 100v1.7"
          />
          <path
            opacity=".76"
            d="M291 70v1.7 M291 75v1.7 M291 80v1.7 M291 85v1.7 M291 90v1.7 M291 95v1.7 M291 100v1.7"
          />
          <path d="M296 106V67h22V106M296 70h22" />
          <path
            opacity=".76"
            d="M299 73v1.7 M299 78v1.7 M299 83v1.7 M299 88v1.7 M299 93v1.7 M299 98v1.7"
          />
          <path
            opacity=".76"
            d="M303 73v1.7 M303 78v1.7 M303 83v1.7 M303 88v1.7 M303 93v1.7 M303 98v1.7"
          />
          <path
            opacity=".76"
            d="M307 73v1.7 M307 78v1.7 M307 83v1.7 M307 88v1.7 M307 93v1.7 M307 98v1.7"
          />
          <path
            opacity=".76"
            d="M311 73v1.7 M311 78v1.7 M311 83v1.7 M311 88v1.7 M311 93v1.7 M311 98v1.7"
          />
          <path
            opacity=".76"
            d="M315 73v1.7 M315 78v1.7 M315 83v1.7 M315 88v1.7 M315 93v1.7 M315 98v1.7"
          />
          <path d="M318 106V68h23V106M318 71h23" />
          <path d="M321 68v-4h4v4" />
          <path
            opacity=".76"
            d="M321 74v1.7 M321 79v1.7 M321 84v1.7 M321 89v1.7 M321 94v1.7 M321 99v1.7"
          />
          <path
            opacity=".76"
            d="M325 74v1.7 M325 79v1.7 M325 84v1.7 M325 89v1.7 M325 94v1.7 M325 99v1.7"
          />
          <path
            opacity=".76"
            d="M329 74v1.7 M329 79v1.7 M329 84v1.7 M329 89v1.7 M329 94v1.7 M329 99v1.7"
          />
          <path
            opacity=".76"
            d="M333 74v1.7 M333 79v1.7 M333 84v1.7 M333 89v1.7 M333 94v1.7 M333 99v1.7"
          />
          <path
            opacity=".76"
            d="M337 74v1.7 M337 79v1.7 M337 84v1.7 M337 89v1.7 M337 94v1.7 M337 99v1.7"
          />
          <path d="M341 106V63h20V106M341 66h20" />
          <path
            opacity=".76"
            d="M344 69v1.7 M344 74v1.7 M344 79v1.7 M344 84v1.7 M344 89v1.7 M344 94v1.7 M344 99v1.7"
          />
          <path
            opacity=".76"
            d="M348 69v1.7 M348 74v1.7 M348 79v1.7 M348 84v1.7 M348 89v1.7 M348 94v1.7 M348 99v1.7"
          />
          <path
            opacity=".76"
            d="M352 69v1.7 M352 74v1.7 M352 79v1.7 M352 84v1.7 M352 89v1.7 M352 94v1.7 M352 99v1.7"
          />
          <path
            opacity=".76"
            d="M356 69v1.7 M356 74v1.7 M356 79v1.7 M356 84v1.7 M356 89v1.7 M356 94v1.7 M356 99v1.7"
          />
          <path d="M4 88V47l15-4v45M22 86V43l16 5v38M11 45v35m19-34v34M53 88V60h7v28M54 60l2.5-16L59 60M56.5 44v-4" />
          <path d="M95 88h38V66h-6V55h-5V44l-8-11-8 11v11h-5v11h-6ZM104 55h20m-18-11h16m-21 22h26M114 33v-6m-2 2h4M110 54v-7m4 7v-7m4 7v-7m-13 18v-6m5 6v-6m5 6v-6m5 6v-6m4 6v-6" />
          <path d="M283 85V63c0-20 5-33 11-33s11 13 11 33v22Zm5-5V60q1-25 6-30 5 5 6 30v20M294 30v50M286 43h16m-18 6h20m-20 6h20m-21 6h22m-22 6h22m-22 6h22" />
          <path d="M326 86V53h16v33m-16-29h16m-16 4h16m-16 4h16m-16 4h16m-16 4h16M161 90V65l9-13 10 13v25" />
          <path d="M212 6v9m-3-5h6M199 78l6-36 7-27 7 27 6 36ZM212 21v49M205 45h14m-16 13h18" />
          <g transform="translate(187 24)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <g transform="translate(197 18)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <g transform="translate(227 18)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <g transform="translate(237 24)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <g transform="translate(179 38)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <g transform="translate(245 38)">
            <path d="M-5 65-3 23 0 7 3 23 5 65ZM-3 22h6m-7 12h8M0 7V0m-2 3h4M0 15v16m0 7v5m0 4v5" />
            <circle cy="6" r="1.5" />
          </g>
          <path d="M178 93V76l9-14 8 10 7-9 10-19 10 19 7 9 8-10 9 14v17Zm17-21v12m34-12v12m-27-5 10-20 10 20m-15 2 5-11 5 11" />
          <path d="M148 87V62l5-8 5 8v25m-5-33V43m-5 21h10" />
          <path d="M-3 106V86h23V106M-3 89h23" />
          <path d="M0 86v-4h4v4" />
          <path opacity=".76" d="M0 92v1.7 M0 97v1.7" />
          <path opacity=".76" d="M4 92v1.7 M4 97v1.7" />
          <path opacity=".76" d="M8 92v1.7 M8 97v1.7" />
          <path opacity=".76" d="M12 92v1.7 M12 97v1.7" />
          <path opacity=".76" d="M16 92v1.7 M16 97v1.7" />
          <path d="M20 106V82h10V106M20 85h10" />
          <path opacity=".76" d="M23 88v1.7 M23 93v1.7 M23 98v1.7" />
          <path opacity=".76" d="M27 88v1.7 M27 93v1.7 M27 98v1.7" />
          <path d="M30 106V78h23V106M30 81h23" />
          <path opacity=".76" d="M33 84v1.7 M33 89v1.7 M33 94v1.7 M33 99v1.7" />
          <path opacity=".76" d="M37 84v1.7 M37 89v1.7 M37 94v1.7 M37 99v1.7" />
          <path opacity=".76" d="M41 84v1.7 M41 89v1.7 M41 94v1.7 M41 99v1.7" />
          <path opacity=".76" d="M45 84v1.7 M45 89v1.7 M45 94v1.7 M45 99v1.7" />
          <path opacity=".76" d="M49 84v1.7 M49 89v1.7 M49 94v1.7 M49 99v1.7" />
          <path d="M53 106V89h17V106M53 92h17" />
          <path opacity=".76" d="M56 95v1.7 M56 100v1.7" />
          <path opacity=".76" d="M60 95v1.7 M60 100v1.7" />
          <path opacity=".76" d="M64 95v1.7 M64 100v1.7" />
          <path opacity=".76" d="M68 95v1.7 M68 100v1.7" />
          <path d="M70 106V90h14V106M70 93h14" />
          <path d="M73 90v-4h4v4" />
          <path opacity=".76" d="M73 96v1.7 M73 101v1.7" />
          <path opacity=".76" d="M77 96v1.7 M77 101v1.7" />
          <path opacity=".76" d="M81 96v1.7 M81 101v1.7" />
          <path d="M84 106V92h16V106M84 95h16" />
          <path d="M87 92v-4h4v4" />
          <path opacity=".76" d="M87 98v1.7" />
          <path opacity=".76" d="M91 98v1.7" />
          <path opacity=".76" d="M95 98v1.7" />
          <path d="M100 106V90h12V106M100 93h12" />
          <path opacity=".76" d="M103 96v1.7 M103 101v1.7" />
          <path opacity=".76" d="M107 96v1.7 M107 101v1.7" />
          <path d="M112 106V78h8V106M112 81h8" />
          <path d="M115 78v-4h4v4" />
          <path opacity=".76" d="M115 84v1.7 M115 89v1.7 M115 94v1.7 M115 99v1.7" />
          <path d="M120 106V87h14V106M120 90h14" />
          <path opacity=".76" d="M123 93v1.7 M123 98v1.7" />
          <path opacity=".76" d="M127 93v1.7 M127 98v1.7" />
          <path opacity=".76" d="M131 93v1.7 M131 98v1.7" />
          <path d="M134 106V87h14V106M134 90h14" />
          <path d="M137 87v-4h4v4" />
          <path opacity=".76" d="M137 93v1.7 M137 98v1.7" />
          <path opacity=".76" d="M141 93v1.7 M141 98v1.7" />
          <path opacity=".76" d="M145 93v1.7 M145 98v1.7" />
          <path d="M148 106V79h14V106M148 82h14" />
          <path opacity=".76" d="M151 85v1.7 M151 90v1.7 M151 95v1.7 M151 100v1.7" />
          <path opacity=".76" d="M155 85v1.7 M155 90v1.7 M155 95v1.7 M155 100v1.7" />
          <path opacity=".76" d="M159 85v1.7 M159 90v1.7 M159 95v1.7 M159 100v1.7" />
          <path d="M162 106V81h22V106M162 84h22" />
          <path opacity=".76" d="M165 87v1.7 M165 92v1.7 M165 97v1.7" />
          <path opacity=".76" d="M169 87v1.7 M169 92v1.7 M169 97v1.7" />
          <path opacity=".76" d="M173 87v1.7 M173 92v1.7 M173 97v1.7" />
          <path opacity=".76" d="M177 87v1.7 M177 92v1.7 M177 97v1.7" />
          <path opacity=".76" d="M181 87v1.7 M181 92v1.7 M181 97v1.7" />
          <path d="M184 106V90h14V106M184 93h14" />
          <path opacity=".76" d="M187 96v1.7 M187 101v1.7" />
          <path opacity=".76" d="M191 96v1.7 M191 101v1.7" />
          <path opacity=".76" d="M195 96v1.7 M195 101v1.7" />
          <path d="M198 106V92h23V106M198 95h23" />
          <path opacity=".76" d="M201 98v1.7" />
          <path opacity=".76" d="M205 98v1.7" />
          <path opacity=".76" d="M209 98v1.7" />
          <path opacity=".76" d="M213 98v1.7" />
          <path opacity=".76" d="M217 98v1.7" />
          <path d="M221 106V87h11V106M221 90h11" />
          <path d="M224 87v-4h4v4" />
          <path opacity=".76" d="M224 93v1.7 M224 98v1.7" />
          <path opacity=".76" d="M228 93v1.7 M228 98v1.7" />
          <path d="M232 106V89h18V106M232 92h18" />
          <path d="M235 89v-4h4v4" />
          <path opacity=".76" d="M235 95v1.7 M235 100v1.7" />
          <path opacity=".76" d="M239 95v1.7 M239 100v1.7" />
          <path opacity=".76" d="M243 95v1.7 M243 100v1.7" />
          <path opacity=".76" d="M247 95v1.7 M247 100v1.7" />
          <path d="M250 106V87h23V106M250 90h23" />
          <path opacity=".76" d="M253 93v1.7 M253 98v1.7" />
          <path opacity=".76" d="M257 93v1.7 M257 98v1.7" />
          <path opacity=".76" d="M261 93v1.7 M261 98v1.7" />
          <path opacity=".76" d="M265 93v1.7 M265 98v1.7" />
          <path opacity=".76" d="M269 93v1.7 M269 98v1.7" />
          <path d="M273 106V78h16V106M273 81h16" />
          <path d="M276 78v-4h4v4" />
          <path opacity=".76" d="M276 84v1.7 M276 89v1.7 M276 94v1.7 M276 99v1.7" />
          <path opacity=".76" d="M280 84v1.7 M280 89v1.7 M280 94v1.7 M280 99v1.7" />
          <path opacity=".76" d="M284 84v1.7 M284 89v1.7 M284 94v1.7 M284 99v1.7" />
          <path d="M289 106V80h23V106M289 83h23" />
          <path d="M292 80v-4h4v4" />
          <path opacity=".76" d="M292 86v1.7 M292 91v1.7 M292 96v1.7 M292 101v1.7" />
          <path opacity=".76" d="M296 86v1.7 M296 91v1.7 M296 96v1.7 M296 101v1.7" />
          <path opacity=".76" d="M300 86v1.7 M300 91v1.7 M300 96v1.7 M300 101v1.7" />
          <path opacity=".76" d="M304 86v1.7 M304 91v1.7 M304 96v1.7 M304 101v1.7" />
          <path opacity=".76" d="M308 86v1.7 M308 91v1.7 M308 96v1.7 M308 101v1.7" />
          <path d="M312 106V84h21V106M312 87h21" />
          <path d="M315 84v-4h4v4" />
          <path opacity=".76" d="M315 90v1.7 M315 95v1.7 M315 100v1.7" />
          <path opacity=".76" d="M319 90v1.7 M319 95v1.7 M319 100v1.7" />
          <path opacity=".76" d="M323 90v1.7 M323 95v1.7 M323 100v1.7" />
          <path opacity=".76" d="M327 90v1.7 M327 95v1.7 M327 100v1.7" />
          <path opacity=".76" d="M331 90v1.7 M331 95v1.7 M331 100v1.7" />
          <path d="M333 106V83h8V106M333 86h8" />
          <path d="M336 83v-4h4v4" />
          <path opacity=".76" d="M336 89v1.7 M336 94v1.7 M336 99v1.7" />
          <path d="M341 106V86h14V106M341 89h14" />
          <path opacity=".76" d="M344 92v1.7 M344 97v1.7" />
          <path opacity=".76" d="M348 92v1.7 M348 97v1.7" />
          <path opacity=".76" d="M352 92v1.7 M352 97v1.7" />
          <path d="M355 106V85h19V106M355 88h19" />
          <path opacity=".76" d="M358 91v1.7 M358 96v1.7 M358 101v1.7" />
          <path opacity=".76" d="M362 91v1.7 M362 96v1.7 M362 101v1.7" />
          <path opacity=".76" d="M366 91v1.7 M366 96v1.7 M366 101v1.7" />
          <path opacity=".76" d="M370 91v1.7 M370 96v1.7 M370 101v1.7" />
        </g>
      </g>
      <path
        className="lit"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.45"
        strokeLinecap="round"
        d="M4 97v1.8 M8 92v1.8 M12 92v1.8 M23 98v1.8 M27 93v1.8 M33 84v1.8 M33 94v1.8 M37 99v1.8 M41 84v1.8 M41 99v1.8 M45 94v1.8 M49 84v1.8 M49 99v1.8 M56 100v1.8 M60 95v1.8 M73 101v1.8 M103 101v1.8 M107 96v1.8 M115 99v1.8 M127 98v1.8 M137 98v1.8 M141 98v1.8 M145 98v1.8 M151 85v1.8 M151 100v1.8 M155 90v1.8 M155 95v1.8 M159 100v1.8 M165 97v1.8 M169 97v1.8 M173 87v1.8 M177 87v1.8 M177 92v1.8 M177 97v1.8 M187 101v1.8 M201 98v1.8 M217 98v1.8 M228 93v1.8 M228 98v1.8 M235 100v1.8 M247 95v1.8 M247 100v1.8 M253 93v1.8 M257 98v1.8 M265 93v1.8 M292 91v1.8 M300 96v1.8 M308 91v1.8 M315 95v1.8 M319 100v1.8 M323 90v1.8 M331 95v1.8 M336 94v1.8 M344 97v1.8 M352 92v1.8 M358 91v1.8 M358 96v1.8 M362 91v1.8 M366 96v1.8 M370 101v1.8"
      />
    </svg>
  )
}
