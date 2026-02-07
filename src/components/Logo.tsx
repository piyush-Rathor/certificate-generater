interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export function Logo({ size = 'md' }: LogoProps) {
  const sizeClasses = {
    xs: { container: 'gap-1', icon: 'w-5 h-5', title: 'text-xs', subtitle: 'text-[10px]' },
    sm: { container: 'gap-1.5', icon: 'w-7 h-7', title: 'text-sm', subtitle: 'text-xs' },
    md: { container: 'gap-2', icon: 'w-10 h-10', title: 'text-sm', subtitle: 'text-xs' },
    lg: { container: 'gap-2.5', icon: 'w-12 h-12', title: 'text-base', subtitle: 'text-sm' },
  };

  const classes = sizeClasses[size];

  return (
    <div className={`flex items-center ${classes.container} group cursor-pointer`}>
      {/* Logo Icon with Animation */}
      <div className={`relative ${classes.icon}`}>
        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
        
        {/* Main Logo SVG */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative ${classes.icon} drop-shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {/* Certificate Base - Rotated Card */}
          <g className="animate-bounce" style={{ animationDuration: '3s' }}>
            {/* Main Certificate Rectangle */}
            <rect
              x="6"
              y="8"
              width="28"
              height="24"
              rx="2"
              fill="#3B82F6"
              opacity="0.9"
            />
            <rect
              x="8"
              y="10"
              width="24"
              height="20"
              rx="1.5"
              fill="#FFFFFF"
              opacity="0.95"
            />

            {/* Decorative Lines */}
            <line x1="10" y1="14" x2="30" y2="14" stroke="#3B82F6" strokeWidth="1" />
            <line x1="10" y1="19" x2="30" y2="19" stroke="#DBEAFE" strokeWidth="0.8" />
            <line x1="10" y1="24" x2="30" y2="24" stroke="#DBEAFE" strokeWidth="0.8" />

            {/* Award Star - Top Right */}
            <g className="animate-spin" style={{ transformOrigin: '32px 12px', animationDuration: '4s' }}>
              <path
                d="M32 8 L33.5 13 L38.5 13 L34.5 16.5 L36 21.5 L32 18 L28 21.5 L29.5 16.5 L25.5 13 L30.5 13 Z"
                fill="#FBBF24"
                opacity="0.9"
              />
            </g>

            {/* Side Ribbon - Left */}
            <path
              d="M4 15 Q5 18 4 21"
              stroke="#A78BFA"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M36 15 Q35 18 36 21"
              stroke="#A78BFA"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          {/* Checkmark Icon - Subtle Accent */}
          <g className="group-hover:translate-y-0.5 transition-transform duration-300">
            <path
              d="M20 28 L16 24 L17.5 22.5 L20 25 L26.5 18.5 L28 20 Z"
              fill="#10B981"
              opacity="0.7"
            />
          </g>
        </svg>
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        <span className={`font-black ${classes.title} bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-purple-700 transition-all duration-300`}>
          CertifyHub
        </span>
        <span className={`${classes.subtitle} text-gray-500 font-semibold group-hover:text-gray-700 transition-colors`}>
          Certificates
        </span>
      </div>
    </div>
  );
}
