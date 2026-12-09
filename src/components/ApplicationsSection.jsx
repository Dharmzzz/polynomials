import {
  Activity,
  AudioWaveform,
  Cpu,
  PenTool,
  ShieldCheck,
  Sigma,
} from 'lucide-react';

const APPLICATIONS = [
  {
    icon: Sigma,
    title: 'Computer Algebra Systems (CAS)',
    examples: 'MATLAB, SymPy, WolframAlpha',
    description:
      'Symbolic math engines represent expressions of huge degree (like x¹⁰⁰⁰ + 3x + 1) as sparse term lists so algebraic simplification, integration, and differentiation stay lightning-fast.',
    structHint: 'coeff = term factor, exp = symbolic power',
    accent: 'turquoise',
  },
  {
    icon: PenTool,
    title: 'Computer Graphics & Animation',
    examples: 'Bézier Curves, B-Splines, TrueType Fonts',
    description:
      'Smooth 2D/3D paths, vector font outlines, and keyframe easing curves are evaluated as cubic polynomials in parameter t using compact coefficient-exponent pairs.',
    structHint: 'coeff = blend weight, exp = power of t',
    accent: 'cocoa',
  },
  {
    icon: AudioWaveform,
    title: 'Signal Processing & Audio Engineering',
    examples: 'FIR / IIR Digital Filters, Equalizers',
    description:
      'Audio equalizers and noise filters are modeled as Z-transform polynomials where sparse high-delay taps (echoes or comb filters) map directly to (coeff, delay) structs.',
    structHint: 'coeff = tap gain, exp = sample delay z⁻ⁿ',
    accent: 'sand',
  },
  {
    icon: Cpu,
    title: 'Control Systems & Robotics',
    examples: 'Drone PID Loops, Robotic Arm Trajectories',
    description:
      'Transfer functions and characteristic equations determine stability margins, while 5th-degree spline polynomials plan jerk-free robot joint motion paths.',
    structHint: 'coeff = system gain, exp = s-domain order',
    accent: 'turquoise',
  },
  {
    icon: ShieldCheck,
    title: 'Cryptography & Error-Correcting Codes',
    examples: 'CRC Checksums, QR Codes, AES Encryption',
    description:
      'Data packets and QR codes are treated as polynomials over finite fields GF(2) and GF(2⁸). CRC-32 hardware uses sparse polynomials like x³² + x²⁶ + … + 1.',
    structHint: 'coeff = bit / byte, exp = bit position',
    accent: 'cocoa',
  },
  {
    icon: Activity,
    title: 'Physics & Engineering Simulations',
    examples: 'Finite Element Analysis (FEA), Sensor Calibration',
    description:
      'Structural stress meshes, aerodynamic fluid models, and thermocouple calibration lookup curves fit sensor readings using sparse multivariable polynomial approximations.',
    structHint: 'coeff = fit constant, exp = model order',
    accent: 'sand',
  },
];

const CARD_ACCENTS = {
  turquoise: 'bg-turquoise-50 text-turquoise-700 border-turquoise-200',
  cocoa: 'bg-cocoa-100 text-cocoa-800 border-cocoa-200',
  sand: 'bg-sand-100 text-cocoa-700 border-sand-300',
};

export default function ApplicationsSection() {
  return (
    <section id="applications" className="border-b border-sand-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
            Section 5 • Real-World Applications
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-cocoa-950 sm:text-4xl">
            Where Polynomials &amp; <code className="font-mono text-turquoise-700">struct</code> Representations Are Used
          </h2>
          <p className="mt-2.5 text-base text-cocoa-700">
            The exact <code className="font-mono text-cocoa-900">(coeff, exp)</code> pattern you practice in C powers real engines across graphics, audio DSP, robotics, and security.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APPLICATIONS.map((app) => {
            const Icon = app.icon;
            return (
              <article
                key={app.title}
                className="group flex flex-col justify-between rounded-2xl border border-sand-200 bg-sand-50/70 p-6 transition hover:-translate-y-0.5 hover:border-turquoise-400 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${CARD_ACCENTS[app.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-sand-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-cocoa-700">
                      {app.examples}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-cocoa-950">{app.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-700">{app.description}</p>
                </div>

                <div className="mt-5 rounded-xl border border-sand-200 bg-white px-3 py-2 font-mono text-[11px] font-semibold text-cocoa-800">
                  <span className="text-turquoise-700">struct Term:</span> {app.structHint}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
