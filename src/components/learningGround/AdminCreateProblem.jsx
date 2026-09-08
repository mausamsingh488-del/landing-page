import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axiosClient from '../../utils/axiosClient';
import { useNavigate } from 'react-router';

import Header from './Header';
import Footer from './Footer';

const problemSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
difficulty: z.enum(['Basic', 'Easy', 'Medium', 'Hard']),
  tags: z.enum([
  'Basic',
  'Arrays',
  'Sliding Window & Two Pointer',
  'Strings',
  '2D Arrays(Matrix)',
  'Searching & Sorting',
  'Backtracking',
  'Linked List',
  'Double Linked List',
  'Stacks',
  'Queues',
  'Stacks & Queues',
  'Recursion',
  'Greedy',
  'Tree',
  'Binary Trees',
  'Binary Search Trees(BST)',
  'Heaps',
  'Hashing',
  'Heaps & Hashing',
  'Graphs',
  'Tries',
  'DP',
  'Bit Manipulation',
  'Segment Trees'
]),
companies: z.array(
  z.enum([
    'Accenture','Accolite','Adobe','Agoda','Airbnb','Alibaba','Amazon',
    'American Express','Anduril','Apple','Arcesium','Arista Networks',
    'Autodesk','Axon','BlackRock','Bloomberg','Booking.com','ByteDance',
    'Capital One','Cisco','Citadel','Coinbase','Coupang','Databricks',
    'Deloitte','Directi','DocuSign','DoorDash','Dropbox','Dunzo','eBay',
    'EPAM Systems','Expedia','Facebook','Flipkart','Goldman Sachs','Google',
    'Grab','Hudson River Trading','Huawei','IBM','Infosys','Intuit',
    'Jane Street','JPMorgan Chase','LinkedIn','Lyft','MakeMyTrip',
    'MathWorks','Media.net','Meta','Microsoft','MongoDB','Morgan Stanley',
    'Moonfrog Labs','Netflix','Nvidia','Nutanix','Ola Cabs','OpenAI',
    'Oracle','Optiver','OYO Rooms','Palantir','Palo Alto Networks',
    'PayPal','Paytm','PhonePe','Pinterest','Pubmatic','Qualcomm','Quikr',
    'Reddit','Rippling','Robinhood','Roku','Rubrik','Salesforce','Samsung',
    'Sapient','ServiceNow','Snap','Snapdeal','Snowflake','SoFi','Spotify',
    'Squarepoint Capital','Stripe','Swiggy','Tata Consultancy Services',
    'Tencent','Tesla','TikTok','Times Internet','Twilio','Two Sigma',
    'Uber','Visa','Walmart Labs','Wayfair','Waymo','Wells Fargo','X',
    'Yahoo','Yandex','Yelp','Zoho','Zomato'
  ])
).optional(),
  stage: z.number().min(1).max(25),

  // 🔥 FEATURE FIELDS (OPTIONAL)
  isFeatured: z.boolean().optional(),
  why: z.object({
  description: z.string().optional()
}).optional(),

hints: z.array(z.string()).optional(),

interviewRelevance: z.string().optional(),

similarProblems: z.array(z.string()).optional(),

  constraints: z.string().optional(),

  timeComplexity: z.enum([
  "O(1)",
  "O(log n)",
  "O(√n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
  "O(n³)",
  "O(2ⁿ)",
  "O(n!)"
]).optional(),

spaceComplexity: z.enum([
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
  "O(2ⁿ)",
  "O(n!)"
]).optional(),
 

  visibleTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required'),
      explanation: z.string().min(1, 'Explanation is required')
    })
  ).min(1),

  hiddenTestCases: z.array(
    z.object({
      input: z.string().min(1),
      output: z.string().min(1)
    })
  ).min(1),

  startCode: z.array(
    z.object({
      language: z.string(),
      initialCode: z.string().min(1)
    })
  ).length(2),

  referenceSolution: z.array(
    z.object({
      language: z.string(),
      completeCode: z.string().min(1)
    })
  ).length(2),
}); 



function AdminCreateProblem() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      title: '',
      description: '',
      difficulty: 'Easy',
      tags: 'Arrays',
      companies: [],
      stage: 1,
      why: { description: '' },
hints: [''],
interviewRelevance: '',
similarProblems: [''],
      // 🔥 FEATURE DEFAULTS
      isFeatured: false,
      constraints: '',
timeComplexity: '',
spaceComplexity: '',
      

      visibleTestCases: [{ input: '', output: '', explanation: '' }],
      hiddenTestCases: [{ input: '', output: '' }],
      startCode: [
        { language: 'C++', initialCode: '' },
        { language: 'Java', initialCode: '' },
      ],
      referenceSolution: [
        { language: 'C++', completeCode: '' },
        { language: 'Java', completeCode: '' },
      ]
    }
  });

  const isFeaturedWatch = watch("isFeatured");

  

  const { fields: visibleFields, append: appendVisible, remove: removeVisible } =
    useFieldArray({ control, name: 'visibleTestCases' });

  const { fields: hiddenFields, append: appendHidden, remove: removeHidden } =
    useFieldArray({ control, name: 'hiddenTestCases' });

    const { fields: hintFields, append: appendHint, remove: removeHint } =
  useFieldArray({ control, name: 'hints' });

const { fields: similarFields, append: appendSimilar, remove: removeSimilar } =
  useFieldArray({ control, name: 'similarProblems' });

  const { fields: startCodeFields } =
    useFieldArray({ control, name: 'startCode' });

  const onSubmit = async (data) => {
    try {
      const formattedData = {
      ...data,
      companies: data.companies || [],
      timeComplexity: problem.timeComplexity?.trim?.() || '',
spaceComplexity: problem.spaceComplexity?.trim?.() || '',
constraints: problem.constraints || '',
interviewRelevance: problem.interviewRelevance || '',

  hints: data.hints?.filter(Boolean) || [],
  similarProblems: data.similarProblems?.filter(Boolean) || [],
    };

      await axiosClient.post('/problem/create', formattedData);
      alert('Problem created successfully!');
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
  <div className="min-h-screen flex flex-col">

    
      <Header />

    {/* 🔹 MAIN */}
        <div className="flex-1 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">

    <div className="container mx-auto px-6 py-10">

      {/* TITLE */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Create New Problem</h1>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-sm bg-white/10 text-white border border-white/20 hover:bg-white/20"
        >
          Back
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

        {/* 🔹 BASIC INFO */}
        <div className="card bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6">
  <h2 className="text-xl font-semibold mb-4 text-purple-300">Basic Information</h2>

  <input {...register('title')} placeholder="Title"
    className="input bg-white/10 border-white/20 text-white placeholder-gray-300 w-full mb-3" />
  {errors.title && <p className="text-red-400">{errors.title.message}</p>}

  <textarea {...register('description')} placeholder="Description"
    className="textarea bg-white/10 border-white/20 text-white placeholder-gray-300 w-full mb-3" />
  {errors.description && <p className="text-red-400">{errors.description.message}</p>}

  <div className="flex gap-4 items-center">

    {/* Difficulty */}
    <select {...register('difficulty')}
      className="select cursor-pointer bg-white/10 border-white/20 text-white w-1/3">
      {['Basic', 'Easy', 'Medium', 'Hard'].map(level => (
        <option key={level} value={level}>{level}</option>
      ))}
    </select>

    {/* Tags */}
    <select {...register('tags')}
      className="select cursor-pointer bg-white/10 border-white/20 text-white w-1/3">
      {[
        'Basic','Arrays','Sliding Window & Two Pointer','Strings','2D Arrays(Matrix)',
        'Searching & Sorting','Backtracking','Linked List','Double Linked List',
        'Stacks','Queues','Stacks & Queues','Recursion','Greedy','Tree',
        'Binary Trees','Binary Search Trees(BST)','Heaps','Hashing',
        'Heaps & Hashing','Graphs','Tries','DP','Bit Manipulation','Segment Trees'
      ].map(tag => (
        <option key={tag} value={tag}>{tag}</option>
      ))}
    </select>

    {/* Companies */}
<select
  multiple
  {...register('companies')}
  className="select cursor-pointer bg-white/10 border-white/20 text-white w-1/3 h-28"
>
  {[
    'Accenture','Accolite','Adobe','Agoda','Airbnb','Alibaba','Amazon',
    'American Express','Anduril','Apple','Arcesium','Arista Networks',
    'Autodesk','Axon','BlackRock','Bloomberg','Booking.com','ByteDance',
    'Capital One','Cisco','Citadel','Coinbase','Coupang','Databricks',
    'Deloitte','Directi','DocuSign','DoorDash','Dropbox','Dunzo','eBay',
    'EPAM Systems','Expedia','Facebook','Flipkart','Goldman Sachs','Google',
    'Grab','Hudson River Trading','Huawei','IBM','Infosys','Intuit',
    'Jane Street','JPMorgan Chase','LinkedIn','Lyft','MakeMyTrip',
    'MathWorks','Media.net','Meta','Microsoft','MongoDB','Morgan Stanley',
    'Moonfrog Labs','Netflix','Nvidia','Nutanix','Ola Cabs','OpenAI',
    'Oracle','Optiver','OYO Rooms','Palantir','Palo Alto Networks',
    'PayPal','Paytm','PhonePe','Pinterest','Pubmatic','Qualcomm','Quikr',
    'Reddit','Rippling','Robinhood','Roku','Rubrik','Salesforce','Samsung',
    'Sapient','ServiceNow','Snap','Snapdeal','Snowflake','SoFi','Spotify',
    'Squarepoint Capital','Stripe','Swiggy','Tata Consultancy Services',
    'Tencent','Tesla','TikTok','Times Internet','Twilio','Two Sigma',
    'Uber','Visa','Walmart Labs','Wayfair','Waymo','Wells Fargo','X',
    'Yahoo','Yandex','Yelp','Zoho','Zomato'
  ].map(c => (
    <option key={c} value={c}>{c}</option>
  ))}
</select>

    <select {...register('stage', { valueAsNumber: true })}
        className="select cursor-pointer bg-white/10 border-white/20 text-white">
        {[...Array(25)].map((_, i) => (
          <option key={i + 1} value={i + 1}>Stage {i + 1}</option>
        ))}
      </select>

      <label className="flex items-center gap-2 px-3 py-2 bg-white/10 border border-white/20 rounded cursor-pointer whitespace-nowrap">
        <input
          type="checkbox"
          {...register('isFeatured')}
          className="checkbox checkbox-warning"
        />
        <span className="text-sm">⭐ Featured</span>
      </label>

  </div>
</div>

{/* 🔹 LEARNING & INSIGHTS */}
<div className="card bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6">
  <h2 className="text-xl font-semibold mb-4 text-pink-300">
    Learning & Insights
  </h2>

  {/* WHY */}
  <div className="mb-4">
    <h3 className="text-sm text-gray-300 mb-2">Why (Description)</h3>
    <textarea
      {...register('why.description')}
      placeholder="Why should user solve this problem?"
      className="textarea bg-white/10 border border-white/20 text-white w-full"
    />
  </div>

  {/* INTERVIEW */}
  <div className="mb-4">
    <h3 className="text-sm text-gray-300 mb-2">Interview Relevance</h3>
    <input
      {...register('interviewRelevance')}
      placeholder="e.g. Asked in product-based companies"
      className="input bg-white/10 border border-white/20 text-white w-full"
    />
  </div>

  {/* HINTS */}
  <div className="mb-4">
    <h3 className="text-sm text-gray-300 mb-2">Hints</h3>

    {hintFields.map((field, index) => (
      <div key={field.id} className="flex gap-2 mb-2">
        <input
          {...register(`hints.${index}`)}
          placeholder={`Hint ${index + 1}`}
          className="input bg-white/10 border border-white/20 text-white w-full"
        />

        <button
          type="button"
          onClick={() => hintFields.length > 1 && removeHint(index)}
          className="text-red-400"
        >
          ✕
        </button>
      </div>
    ))}

    <button
      type="button"
      onClick={() => appendHint('')}
      className="btn btn-sm bg-white/10 border border-white/20 text-white"
    >
      + Add Hint
    </button>
  </div>

  {/* SIMILAR PROBLEMS */}
  <div>
    <h3 className="text-sm text-gray-300 mb-2">Similar Problems (IDs)</h3>

    {similarFields.map((field, index) => (
      <div key={field.id} className="flex gap-2 mb-2">
        <input
          {...register(`similarProblems.${index}`)}
          placeholder="Problem ID"
          className="input bg-white/10 border border-white/20 text-white w-full"
        />

        <button
          type="button"
          onClick={() => similarFields.length > 1 && removeSimilar(index)}
          className="text-red-400"
        >
          ✕
        </button>
      </div>
    ))}

    <button
      type="button"
      onClick={() => appendSimilar('')}
      className="btn btn-sm bg-white/10 border border-white/20 text-white"
    >
      + Add Similar
    </button>
  </div>
</div>

        {/* 🔹 TEST CASES */}
        <div className="card bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-blue-300">Test Cases</h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Visible */}
            <div>
              <h3 className="mb-2">Visible</h3>
              {visibleFields.map((field, index) => (
                <div key={field.id} className="mb-3 border border-white/20 p-3 rounded relative">

                  <button
                    type="button"
                    onClick={() => visibleFields.length > 1 && removeVisible(index)}
                    className="absolute cursor-pointer -top-3 -right-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 text-xs rounded-full shadow"
                  >
                    ✕
                  </button>

                  <input {...register(`visibleTestCases.${index}.input`)}
                    placeholder="Input"
                    className="input bg-white/10 border-white/20 text-white w-full mb-1" />

                  <input {...register(`visibleTestCases.${index}.output`)}
                    placeholder="Output"
                    className="input bg-white/10 border-white/20 text-white w-full mb-1" />

                  <textarea {...register(`visibleTestCases.${index}.explanation`)}
                    placeholder="Explanation"
                    className="textarea bg-white/10 border-white/20 text-white w-full" />
                </div>
              ))}

              <div className="flex justify-center mt-3">
  <button
    type="button"
    onClick={() => appendVisible({ input: '', output: '', explanation: '' })}
    className="btn btn-sm bg-white/10 border border-white/20 text-white"
  >
    + Add
  </button>
</div>
            </div>

            {/* Hidden */}
            <div>
              <h3 className="mb-2">Hidden</h3>
              {hiddenFields.map((field, index) => (
                <div key={field.id} className="mb-3 border border-white/20 p-3 rounded relative">

                  <button
                    type="button"
                    onClick={() => hiddenFields.length > 1 && removeHidden(index)}
                    className="absolute cursor-pointer -top-3 -right-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 text-xs rounded-full shadow"
                  >
                    ✕
                  </button>

                  <input {...register(`hiddenTestCases.${index}.input`)}
                    placeholder="Input"
                    className="input bg-white/10 border-white/20 text-white w-full mb-1" />

                  <input {...register(`hiddenTestCases.${index}.output`)}
                    placeholder="Output"
                    className="input bg-white/10 border-white/20 text-white w-full" />
                </div>
              ))}

              <div className="flex justify-center mt-3">
  <button
    type="button"
    onClick={() => appendHidden({ input: '', output: '' })}
    className="btn btn-sm bg-white/10 border border-white/20 text-white"
  >
    + Add
  </button>
</div>
            </div>

          </div>
        </div>

        {/* 🔹 CONSTRAINTS + COMPLEXITY */}
<div className="card bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6 mt-6">

  <h2 className="text-xl font-semibold mb-4 text-yellow-300">
    Constraints & Complexity
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {/* LEFT SIDE */}
    <div>
      <h3 className="text-sm text-gray-300 mb-2">
        Constraints
      </h3>

      <textarea
        {...register('constraints')}
        placeholder="1 ≤ N ≤ 10^5"
        className="textarea bg-white/10 border border-white/20 text-white w-full h-40 resize-none"
      />
    </div>

    {/* RIGHT SIDE */}
    <div className="flex flex-col gap-4">

      {/* Time Complexity */}
      <div>
        <h3 className="text-sm text-gray-300 mb-2">
          Time Complexity
        </h3>

        <select
          {...register('timeComplexity')}
          className="select bg-white/10 border border-white/20 text-white w-full"
        >
          <option value="">Select</option>
          <option value="O(1)">O(1)</option>
          <option value="O(log n)">O(log n)</option>
          <option value="O(√n)">O(√n)</option>
          <option value="O(n)">O(n)</option>
          <option value="O(n log n)">O(n log n)</option>
          <option value="O(n²)">O(n²)</option>
          <option value="O(n³)">O(n³)</option>
          <option value="O(2ⁿ)">O(2ⁿ)</option>
          <option value="O(n!)">O(n!)</option>
        </select>
      </div>

      {/* Space Complexity */}
      <div>
        <h3 className="text-sm text-gray-300 mb-2">
          Space Complexity
        </h3>

        <select
          {...register('spaceComplexity')}
          className="select bg-white/10 border border-white/20 text-white w-full"
        >
          <option value="">Select</option>
          <option value="O(1)">O(1)</option>
          <option value="O(log n)">O(log n)</option>
          <option value="O(n)">O(n)</option>
          <option value="O(n log n)">O(n log n)</option>
          <option value="O(n²)">O(n²)</option>
          <option value="O(2ⁿ)">O(2ⁿ)</option>
          <option value="O(n!)">O(n!)</option>
        </select>
      </div>

    </div>
  </div>
</div>

        {/* 🔹 CODE */}
        <div className="card bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-green-300">Code Setup</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {startCodeFields.map((field, index) => (
              <div key={field.id} className="border border-white/20 p-4 rounded">
                <h3 className="mb-2">{field.language}</h3>

                <textarea {...register(`startCode.${index}.initialCode`)}
                  placeholder="Starter Code"
                  className="textarea bg-white/10 border-white/20 text-white w-full mb-2" />

                <textarea {...register(`referenceSolution.${index}.completeCode`)}
                  placeholder="Solution"
                  className="textarea bg-white/10 border-white/20 text-white w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* ACTION */}
        <button type="submit"
          className="btn w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none hover:scale-[1.02] transition">
          Create Problem
        </button>

      </form>
    </div>
</div>
    
    <Footer />

  </div>
);
}

export default AdminCreateProblem;