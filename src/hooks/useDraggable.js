/**
 * useDraggable — Desktop-only drag hook with spring-back physics.
 *
 * Bug that was happening:
 *   `.hero-bottle-group--X` has `opacity: 0` in base CSS.
 *   The entry animation's `forwards` fill was the ONLY thing keeping opacity: 1.
 *   When we called `el.style.animation = 'none'` to free the transform,
 *   the fill vanished and opacity collapsed back to 0 → card disappeared.
 *
 * Fix:
 *   Before killing the animation, snapshot BOTH computed transform AND
 *   computed opacity, then apply them as inline styles. The animation can
 *   then be safely removed without any visual change.
 *
 * Only activates on fine-pointer (mouse) devices. Touch / mobile: no effect.
 */

import { useRef, useCallback } from 'react';

export function useDraggable() {
    const elRef = useRef(null);
    const baseTransform = useRef(null); // frozen once on first touch
    const dragState = useRef({ dragging: false, startX: 0, startY: 0, dx: 0, dy: 0 });

    const onMouseDown = useCallback((e) => {
        // Desktop / fine pointer (mouse) only
        if (!window.matchMedia('(pointer: fine)').matches) return;
        if (e.button !== 0) return;
        e.preventDefault();

        const el = elRef.current;
        if (!el) return;

        // ── One-time setup: freeze animation and take ownership of transform + opacity ──
        if (baseTransform.current === null) {
            const style = window.getComputedStyle(el);
            const computedTransform = style.transform === 'none' ? '' : style.transform;
            const computedOpacity   = style.opacity;   // usually "1" by now

            // Lock opacity and transform as inline styles BEFORE killing animation
            // (killing animation would revert opacity back to the base CSS opacity: 0)
            el.style.opacity   = computedOpacity;
            el.style.transform = computedTransform;

            // Now it's safe to kill the animation's grip
            el.style.animation = 'none';

            baseTransform.current = computedTransform;
        }

        const ds = dragState.current;

        // Abort any in-flight spring transition before starting new drag
        el.style.transition = 'none';
        el.style.cursor     = 'grabbing';
        el.style.zIndex     = '99';

        ds.dragging = true;
        ds.startX   = e.clientX - ds.dx;
        ds.startY   = e.clientY - ds.dy;

        const parent = el.parentElement;

        const onMouseMove = (ev) => {
            if (!ds.dragging) return;

            const parentRect = parent.getBoundingClientRect();
            const elRect     = el.getBoundingClientRect();

            let dx = ev.clientX - ds.startX;
            let dy = ev.clientY - ds.startY;

            // Clamp strictly inside parent panel
            const maxDx = (parentRect.width  - elRect.width)  / 2;
            const maxDy = (parentRect.height - elRect.height) / 2;
            dx = Math.max(-maxDx, Math.min(maxDx, dx));
            dy = Math.max(-maxDy, Math.min(maxDy, dy));

            ds.dx = dx;
            ds.dy = dy;

            // Append live drag delta on top of the frozen base transform
            el.style.transform = `${baseTransform.current} translate(${dx}px, ${dy}px)`;
        };

        const onMouseUp = () => {
            ds.dragging = false;
            ds.dx = 0;
            ds.dy = 0;

            // Bouncy spring back — overshoot then settle (0.34, 1.56, 0.64, 1)
            el.style.transition = 'transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease';
            el.style.cursor     = 'grab';
            el.style.zIndex     = '';
            el.style.transform  = baseTransform.current;

            // Clear transition after spring finishes so hover effects still work
            const clear = () => {
                el.style.transition = '';
                el.removeEventListener('transitionend', clear);
            };
            el.addEventListener('transitionend', clear);

            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup',   onMouseUp);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup',   onMouseUp);
    }, []);

    return { ref: elRef, onMouseDown };
}

