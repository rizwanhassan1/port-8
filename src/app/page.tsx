import Image from 'next/image'

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-[80vh] gap-10 px-6">
      
      {/* Left Side - Text */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Crafting Intelligent AI Solutions
        </h1>
        <h2 className="text-xl text-gray-600">
          Designing AI-powered applications to transform data into actionable insights
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed">
          I am an <span className="font-semibold">AI Developer</span> specializing in 
          Machine Learning, Deep Learning, and Natural Language Processing. 
          My focus is to develop intelligent applications that automate processes, 
          provide insights, and enhance user experience.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          With expertise in <strong>TensorFlow, PyTorch, and Next.js</strong>, 
          I build scalable and efficient AI solutions that solve real-world problems. 
          From predictive analytics to AI-powered platforms, my work delivers measurable impact.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          I constantly explore the latest in <span className="font-semibold">Generative AI, Computer Vision, and NLP</span> 
          to create innovative solutions. My goal is to push technology boundaries 
          and contribute to intelligent applications for the future.
        </p>
      </div>

      {/* Right Side - Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <Image
          src="/1.jpg" // Profile picture
          alt="AI Developer"
          width={400}
          height={300}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  )
}
