import Head from 'next/head';
import { useRef, useState } from 'react';
import { useRouter } from 'next/router';
import emailjs from 'emailjs-com';
import Button from '../components/button/Button';
import StyledInput from '../components/input/StyledInput';
import Screen from '../components/screen/Screen';

function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_USER_ID
      )
      .finally(() => {
        setShow(true);
        setName('');
        setEmail('');
        setMessage('');
        window.scrollTo(0, 0);
      });
  };

  return (
    <Screen>
      <Head>
        <title>Contact Us</title>
        <meta
          name="description"
          content="Contact Information of HnCC (Hackathon & Coding Club), BIT Sindri, Dhanbad"
        />
        <meta
          name="keywords"
          content="HTML, CSS, JavaScript, ReactJS, NextJS, TailwindCSS, HnCC, Contact HnCC, Hackathon & Coding Club, BIT Sindri, Dhanbad"
        />
      </Head>
      <section className="container-70 overflow-hidden">
        <ThankYou show={show} />
        <div className={`${show ? 'invisible hidden' : 'visible'} z-10`}>
          <div className="mt-20 mb-10 pt-8 pb-6 sm:mt-14 sm:mb-8">
            <span className="winter-eyebrow mb-4">Reach Out</span>
            <h1 className="text-6xl font-bold text-snow sm:text-4xl leading-tight">
              Interested?
              <br />
              Let&apos;s talk!
            </h1>
            <p className="mt-10 w-2/5 text-lg text-snow-mist leading-relaxed xl:w-3/5 sm:w-full sm:text-base">
              Just fill this simple form in and we will contact you promptly.
              Hate forms? Drop us a line at{' '}
              <span>
                <a
                  className="text-glacier underline decoration-ice hover:decoration-glacier"
                  href="mailto:hnccbits@gmail.com"
                >
                  hnccbits@gmail.com
                </a>
              </span>
            </p>
          </div>
          <div className="mt-16">
            <form ref={form} onSubmit={sendEmail}>
              <div className="flex justify-between items-center flex-wrap xl:flex-col xl:justify-start xl:items-start">
                <StyledInput
                  id="nameInput"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  name="name"
                  label="Your name"
                  required
                  className="w-3/5"
                />
                <StyledInput
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name="email"
                  type="email"
                  label="Your email"
                  required
                  className="w-3/5"
                />
              </div>
              <StyledInput
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                name="message"
                label="Your message"
                required
                className="w-4/5"
              />
              <button type="submit" className="mt-14 flex rounded-full">
                <Button
                  style={{ border: 'none' }}
                  className="bg-glacier text-midnight font-semibold hover:text-midnight"
                >
                  <span
                    style={{
                      color: 'inherit',
                      transition: 'all 220ms ease-in-out',
                    }}
                    className="z-10"
                  >
                    Submit
                  </span>
                </Button>
              </button>
            </form>
          </div>
        </div>
      </section>
    </Screen>
  );
}

export default ContactUs;

function ThankYou({ show }) {
  const router = useRouter();

  return (
    <div
      style={{ transition: 'all 400ms ease-in-out' }}
      className={`mt-28 mb-12 pt-10 pb-8 sm:mt-20 sm:mb-10 absolute ${
        show ? 'visible relative' : 'invisible'
      }`}
    >
      <h1 className="text-6xl font-bold text-snow sm:text-4xl">
        Thank You!
        <br />
        We&apos;ll be in touch shortly.
      </h1>
      <p className="mt-10 w-3/5 text-lg text-snow-mist xl:w-3/5 sm:w-full sm:text-base">
        Feel free to explore some interesting topics on our{' '}
        <span>
          <a className="text-glacier underline" href="https://blog.hnccbits.com/">
            blog
          </a>
        </span>{' '}
        and roam around the{' '}
        <span>
          <a className="text-glacier underline" href="/">
            website
          </a>
        </span>
      </p>
      <div className="mt-12">
        <Button
          onClick={() => router.push('/')}
          style={{ border: 'none' }}
          className="bg-glacier text-midnight font-semibold hover:text-midnight"
        >
          <span
            style={{
              color: 'inherit',
              transition: 'all 300ms ease-in-out',
            }}
            className="z-10"
          >
            Back to home
          </span>
        </Button>
      </div>
    </div>
  );
}
