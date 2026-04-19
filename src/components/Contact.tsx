'use client';

export default function Contact() {
    return (
        <section className="w-screen h-screen flex flex-col justify-center items-center gap-12 py-16">
                <h2 className="text-3xl font-bold text-center mb-8 swing-in-top-fwd">Contact</h2>
                <div>
                    <h5 className="text-xl text-center mb-8 tracking-in-contract">Get in touch</h5>

                    <div className="space-y-6">
                        <div className="flex items-center justify-center gap-2 bounce-in-right">
                            <i className="bi bi-envelope-at text-xl"></i>
                            <span>vjy2080@gmail.com</span>
                        </div>

                        <div className="flex items-center justify-center gap-2 bounce-in-left">
                            <i className="bi bi-geo-alt-fill text-xl"></i>
                            <span>Gandhinagar, Gujarat, India</span>
                        </div>

                        <div className="flex items-center justify-center gap-2 bounce-in-right">
                            <i className="bi bi-telephone-inbound-fill text-xl"></i>
                            <span>+91-9998517185</span>
                        </div>
                    </div>
                </div>
        </section>
    );
}
