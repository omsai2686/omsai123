function FeatureCard({ title, description, color }) {
  return (
    <div className={`${color} p-8 rounded-3xl shadow-sm hover:shadow-xl transition`}>

      <h2 className="text-2xl font-semibold text-gray-900">
        {title}
      </h2>

      <p className="mt-4 text-gray-600 leading-relaxed">
        {description}
      </p>

    </div>
  )
}

export default FeatureCard