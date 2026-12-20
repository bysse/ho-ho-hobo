/**
 * On-screen controls for touch devices: a floating joystick anywhere on the left half
 * (up/down = walk, left/right = turn), plus action and run buttons on the right.
 */
export class TouchControls {
  throttle = 0;
  turn = 0;
  run = false;
  readonly enabled: boolean;

  private readonly root = document.getElementById("touch")!;
  private readonly base = document.getElementById("stick-base")!;
  private readonly knob = document.getElementById("stick-knob")!;
  private stickId: number | null = null;
  private lookId: number | null = null;
  private lookX = 0;
  private lookY = 0;
  private readonly lookDelta = { x: 0, y: 0 };
  private ox = 0;
  private oy = 0;

  constructor(onAction: () => void) {
    this.enabled = "ontouchstart" in window || matchMedia("(pointer: coarse)").matches;
    if (!this.enabled) return;
    document.body.classList.add("touch");

    const zone = document.getElementById("stick-zone")!;
    zone.addEventListener("pointerdown", (e) => {
      if (this.stickId !== null) return;
      this.stickId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      this.ox = e.clientX;
      this.oy = e.clientY;
      this.base.style.left = `${e.clientX}px`;
      this.base.style.top = `${e.clientY}px`;
      this.base.classList.add("on");
      this.move(e.clientX, e.clientY);
    });
    zone.addEventListener("pointermove", (e) => {
      if (e.pointerId === this.stickId) this.move(e.clientX, e.clientY);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.stickId) return;
      this.stickId = null;
      this.throttle = this.turn = 0;
      this.base.classList.remove("on");
      this.knob.style.transform = "translate(-50%, -50%)";
    };
    zone.addEventListener("pointerup", end);
    zone.addEventListener("pointercancel", end);

    // Drag on the right half to turn the camera.
    const lookZone = document.getElementById("look-zone")!;
    lookZone.addEventListener("pointerdown", (e) => {
      if (this.lookId !== null) return;
      this.lookId = e.pointerId;
      lookZone.setPointerCapture(e.pointerId);
      this.lookX = e.clientX;
      this.lookY = e.clientY;
    });
    lookZone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.lookId) return;
      this.lookDelta.x += e.clientX - this.lookX;
      this.lookDelta.y += e.clientY - this.lookY;
      this.lookX = e.clientX;
      this.lookY = e.clientY;
    });
    const endLook = (e: PointerEvent) => {
      if (e.pointerId === this.lookId) this.lookId = null;
    };
    lookZone.addEventListener("pointerup", endLook);
    lookZone.addEventListener("pointercancel", endLook);

    const action = document.getElementById("btn-action")!;
    action.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      onAction();
    });
    const run = document.getElementById("btn-run")!;
    run.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.run = true;
      run.classList.add("held");
    });
    const stopRun = () => {
      this.run = false;
      run.classList.remove("held");
    };
    run.addEventListener("pointerup", stopRun);
    run.addEventListener("pointercancel", stopRun);
    run.addEventListener("pointerleave", stopRun);
  }

  /** Camera drag since the last call, in pixels. */
  takeLook(): { x: number; y: number } {
    const d = { ...this.lookDelta };
    this.lookDelta.x = this.lookDelta.y = 0;
    return d;
  }

  show(on: boolean): void {
    if (this.enabled) this.root.classList.toggle("hidden", !on);
  }

  private move(x: number, y: number): void {
    const max = 55;
    let dx = x - this.ox;
    let dy = y - this.oy;
    const len = Math.hypot(dx, dy);
    if (len > max) {
      dx *= max / len;
      dy *= max / len;
    }
    this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    const dead = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
    this.throttle = dead(-dy / max);
    this.turn = dead(dx / max);
  }
}
