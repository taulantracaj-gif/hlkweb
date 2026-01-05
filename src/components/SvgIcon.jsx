// SvgIcon.jsx
import { useState, useEffect } from 'react';

const SvgIcon = ({ src, alt, className = "", style = {} }) => {
    const [svgContent, setSvgContent] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadSvg = async () => {
            if (!src) {
                setIsLoading(false);
                return;
            }

            // If it's already inline SVG
            if (src.startsWith("<svg")) {
                setSvgContent(src);
                setIsLoading(false);
                return;
            }

            // If it's a URL, fetch and convert to inline
            try {
                const response = await fetch(src);
                const svgText = await response.text();
                setSvgContent(svgText);
            } catch (error) {
                console.error('Failed to load SVG:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSvg();
    }, [src]);

    if (isLoading) {
        return <div className={`service-icon-loading ${className}`} style={style} />;
    }

    if (svgContent) {
        return (
            <div
                dangerouslySetInnerHTML={{ __html: svgContent }}
                className={`service-icon ${className}`}
                style={style}
                aria-label={alt}
            />
        );
    }

    // Fallback to img tag
    return (
        <img
            src={src}
            alt={alt}
            className={`service-icon ${className}`}
            style={style}
        />
    );
};

export default SvgIcon;