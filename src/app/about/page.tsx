import Image from 'next/image'

export default function About() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 px-6">
      {/* Image */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/new.jpg"
          alt="About Me"
          width={300}
          height={300}
          className="rounded-xl shadow-lg"
        />
      </div>

      {/* Text */}
      <div className="flex-1 space-y-4 text-center md:text-left">
        <h1 className="text-4xl font-bold text-blue-700">About Me</h1>
        <p className="text-gray-700 leading-relaxed">
          I am Rizwan Hassan, a professional AI Developer with a passion for building
          intelligent, data-driven solutions. I specialize in Machine Learning,
          Deep Learning, and AI system design that provides real-world impact.
        </p>
        <p className="text-gray-700 leading-relaxed">
          My expertise includes frameworks like TensorFlow, PyTorch, and modern web
          development using Next.js and Tailwind CSS. I strive to create scalable
          and efficient applications that combine AI capabilities with smooth
          user experiences.
        </p>
        <p className="text-gray-700 leading-relaxed">
          I am continuously learning and exploring innovative AI technologies,
          including Generative AI, NLP, and Computer Vision, to stay at the forefront
          of AI development and contribute meaningful solutions.
        </p>
      </div>
    </div>
  )
}
