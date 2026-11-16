export default function ContactPage(){
    return (
        <div className="mx-auto max-w-7xl px-6 py-12">
            <title>Contact | Holidaze</title>
            <h1 className="text-4xl">Contact us</h1>
            <p className="mt-2 text-muted">Questions about a booking or your venue? Send us an email.</p>
            <a
               href="mailto:hello@holidaze.example"
               className="mt-6 inline-block rounded-xl bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-dark" 
            >
               Email us     
            </a>   
        </div>
    );
}