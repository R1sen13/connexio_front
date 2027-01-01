export function AuthBackground() {
  return (
    <div className="auth-visual" aria-hidden="true">
      <svg viewBox="0 0 720 720" preserveAspectRatio="xMidYMid slice">
        <g className="wireframe-cube wireframe-cube-large">
          <path d="M375 75 650 0v185l-275 75Z" />
          <path d="m375 260 275-75v185l-275 75Z" />
          <path d="M375 75v185l275-75V0Z" />
          <path d="m375 260 275-75v185l-275 75Z" />
          <path d="m375 75 120 58v185l-120-58Z" />
          <path d="m495 133 155-42v185l-155 42Z" />
        </g>
        <g className="wireframe-cube wireframe-cube-middle">
          <path d="m235 335 190-55 115 55-190 55Z" />
          <path d="M235 335v165l115 58v-168Z" />
          <path d="m350 390 190-55v165l-190 58Z" />
          <path d="m235 500 115 58 190-58" />
          <path d="m350 390 115 56v165" />
        </g>
        <g className="wireframe-cube wireframe-cube-small">
          <path d="m25 525 118-35 72 35-118 35Z" />
          <path d="M25 525v110l72 36V560Z" />
          <path d="m97 560 118-35v110L97 671Z" />
          <path d="m97 560 72 36v110" />
        </g>
        <g className="wireframe-lines">
          <path d="M160 0v720M280 0v720M470 0v720M590 0v720" />
          <path d="M0 170 720 0M0 330 720 160M0 500 720 325M0 670 720 500" />
        </g>
      </svg>
    </div>
  );
}
