"use client";

// The pointing arm pivots around the elbow. Fingers have their own pivots so
// the hand can open independently while the cuff stays attached to the sleeve.
export function Investigator() {
  return <svg className="ink-drawing analyst" viewBox="0 0 560 760" aria-hidden="true"
    stroke="currentColor" strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round" fill="white"
    onPointerMove={event=>{
      if(event.pointerType!=="mouse")return;
      const node=event.currentTarget, box=node.getBoundingClientRect();
      node.style.setProperty("--gaze", (event.clientX-box.left)/box.width*7-4+"px");
    }} onPointerLeave={e=>e.currentTarget.style.removeProperty("--gaze")}>
    <path d="M203 644L438 645 410 756 199 752Z" fill="currentColor"/>
    <path d="M365 756L393 646 437 656 408 757" />
    <path d="M383 751L405 675" strokeWidth="2"/>
    <path d="M290 192L149 334Q109 384 88 464L78 508Q87 565 228 511Z" fill="var(--orange)"/>
    <path d="M149 334L131 429 164 396 187 305Z"/>
    <path d="M183 321L158 447 202 512 215 366Z" fill="currentColor"/>
    <path d="M271 210L371 165 494 268Q525 293 501 377L429 677 278 670 254 604Q236 676 135 664 199 648 193 573L177 314Z"/>
    <path fill="var(--orange)" stroke="none" d="M159 332L188 310 237 272 223 409 270 448 385 225 490 283 480 384 402 676 277 672 248 604Q229 674 127 664 197 648 191 572Z"/>
    <path fill="currentColor" d="M252 505L266 670 124 660Q194 661 207 559Z M410 571L329 554 402 635Z"/>
    <path d="M180 326L186 419M410 553L387 674M250 598L264 669 422 676M206 573L219 615" fill="none" strokeWidth="2"/>
    <path d="M268 187L359 171 392 213 236 447 219 389 231 245Z"/>
    <path d="M277 234L297 249 272 277 254 372 214 447 230 363 263 272 251 246Z" fill="currentColor"/>
    <path fill="currentColor" d="M221 403L381 200 318 314 224 460Z"/>
    <path d="M249 209L223 242 218 372 226 429 231 272 242 278 259 238M364 185L401 211 352 280 359 244 257 379 380 193Z"/>
    <path d="M415 228L384 273 393 248 320 339M416 242L459 277M173 333L161 347M207 335L205 389" fill="none" strokeWidth="2.1"/>
    <path d="M364 317q19-16 47-5l-3 4-45 4Z" stroke="none"/>
    <path d="M357 324l57-3" strokeWidth="2"/>
    <g className="analyst-head">
      <path d="M258 35Q251 146 235 261 290 282 380 191L316 90 316 46Z"/>
      <path d="M256 86Q232 56 226 89 224 110 248 107M236 88l9 8m68-6q14-28 30-10c11 15-6 33-21 26m14-17-12 11"/>
      <path d="M251 29Q240 12 263 7c27-6 48 7 56 29-23-11-43 7-68-7Zm58 7q20-1 15 22l-6 22-12-24Z" fill="currentColor"/>
      <path d="M264 8q-11 17 12 26M273 6q-10 14 15 26M285 9q-5 11 14 21m5-11 8 10m-5 17q7 6 17 5m-15 3 13 5" stroke="white" strokeWidth="2" fill="none"/>
      <path d="M261 57l11 1m13-3q8-6 14-2" strokeWidth="5"/>
      <g className="analyst-eyes" fill="currentColor" stroke="none"><ellipse cx="266" cy="73" rx="3.2" ry="6"/><ellipse cx="293" cy="70" rx="3.4" ry="6"/></g>
      <path d="M277 68l-9 33 14-1m-3 21q10 1 18-11m-4 0 7 2m-8 12 3-2" fill="none"/>
      <path d="M237 262q46 8 107-42-36 44-108 51Z" fill="currentColor" stroke="none"/>
      <path d="M314 71l8 3m-5 6 3 8" strokeWidth="2"/>
    </g>
    <path d="M478 257Q560 298 487 430L433 536Q410 579 343 561L241 519 260 443 367 454Q404 283 478 257Z"/>
    <path fill="var(--orange)" stroke="none" d="M494 276Q528 310 481 411L431 533Q403 576 355 559L233 514 273 436 361 449 392 342 446 280Z"/>
    <path fill="currentColor" stroke="none" d="M364 435Q397 294 485 279 412 300 376 414L450 323 402 382 457 354 386 401Z M357 453L415 482 377 455 384 444Z"/>
    <path d="M406 315q32-36 66-43m-72 34q28-30 56-39m-44 101 49-25m-56 121 16 22m49-62 19-35" fill="none" strokeWidth="2"/>
    <path d="M83 466Q49 530 76 549 107 566 285 501L271 449 130 438Z" fill="var(--orange)"/>
    <path d="M81 540Q122 563 251 492l13 19Q82 586 71 539Z" fill="currentColor" stroke="none"/>
    <path d="M112 497l48-37-64 30m18-13 19-22M260 449L326 436 311 490 255 505Z"/>
    <path d="M309 445L343 424q13-6 27 1l20 11-20 33-48-1-15 8Z"/>
    <path d="M371 468l25 11m-17-20 22 13" strokeWidth="2"/>
    <g className="analyst-arm">
      <path d="M406 542Q363 568 188 483L218 417 367 452Q414 466 425 502" fill="var(--orange)"/>
      <path d="M193 475Q335 551 409 541 355 573 190 496Z" fill="currentColor" stroke="none"/>
      <path d="M391 474l17 31m-26-26 22 30m-57-51 23 6m-38-17 22 7" strokeWidth="2.2"/>
      <g className="analyst-reach">
        <path d="M247 515L158 485 178 411 269 434" fill="var(--orange)" stroke="none"/>
        <path d="M254 430L175 409 151 477 245 507" fill="var(--orange)"/>
        <path d="M203 413L141 397 123 460 189 485Z"/>
        <circle cx="178" cy="451" r="3.5" fill="currentColor"/>
        <circle cx="164" cy="445" r="3" fill="currentColor"/>
        <path d="M193 426l-9 36" strokeWidth="1.8"/>
        <g className="analyst-hand">
          <path d="M139 404q-23-12-36-17l-53-8q-11-2-15 9-14 2-8 14-9 8 1 14-3 13 11 16l43 2 52 19Z"/>
          <path d="M35 388q27-3 60 11M27 402q22-4 57 9m-56 5q32-1 50 7" fill="none"/>
          <path d="M134 403L111 388Q98 376 83 381M127 407l-9-7" fill="none" strokeWidth="2"/>
          <g className="analyst-finger">
            <path d="M103 390L6 356q-10-4-5-11 4-5 15-2l107 40 22 25" />
            <path d="M9 351l13 4m60 37 14 4" strokeWidth="1.8"/>
          </g>
        </g>
      </g>
    </g>
  </svg>;
}
