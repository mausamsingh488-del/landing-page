import { useEffect, useState, useCallback } from "react";

import {
    Home,
    ShieldCheck,
    Globe,
    Tag,
    Wallet,
    Clock3,
    Briefcase,
    User,
    Calendar,
    FileText,
    Rocket,
    Edit2,
    Plus,
    MapPin,
    Clock,
    Building2,
    ChevronRight,
    Search,
    RefreshCw,
    IndianRupee,
    GraduationCap,
    Award,
    Users,
    ExternalLink
} from "lucide-react";

import { useNavigate } from "react-router";

import axiosClient from "../../utils/axiosClient";

import Header2 from "./Header";
import Footer2 from "./Footer";


// ============================================================
// SIDEBAR ITEM
// ============================================================

const SidebarItem = ({
    icon: Icon,
    label,
    active,
    onClick
}) => (
    <button
        onClick={onClick}
        title={label}
        className={`
            w-14
            h-14
            mb-3
            rounded-xl
            cursor-pointer
            flex
            flex-col
            items-center
            justify-center
            transition-all
            duration-200

            ${
                active
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "text-gray-500 hover:bg-indigo-50 hover:text-indigo-600"
            }
        `}
    >
        <Icon size={21} />

        <span className="text-[9px] mt-1 font-medium">
            {label}
        </span>
    </button>
);


// ============================================================
// EMPTY STATE
// ============================================================

const EmptyState = ({
    title,
    message
}) => (
    <div className="
        flex
        flex-col
        items-center
        justify-center
        py-24
        text-center
    ">

        <div className="
            w-16
            h-16
            rounded-full
            bg-indigo-50
            flex
            items-center
            justify-center
            mb-4
        ">
            <FileText
                size={28}
                className="text-indigo-500"
            />
        </div>

        <h3 className="
            text-lg
            font-bold
            text-gray-700
        ">
            {title}
        </h3>

        <p className="
            text-sm
            text-gray-400
            mt-2
        ">
            {message || `No ${title.toLowerCase()} found.`}
        </p>

    </div>
);


const TagPill = ({
    children,
    variant = "indigo",
}) => {
    const variants = {
        indigo:
            "bg-indigo-50 text-indigo-600 border-indigo-100",

        purple:
            "bg-purple-50 text-purple-600 border-purple-100",

        green:
            "bg-emerald-50 text-emerald-600 border-emerald-100",

        yellow:
            "bg-yellow-50 text-yellow-700 border-yellow-100",

        orange:
            "bg-orange-50 text-orange-600 border-orange-100",

        blue:
            "bg-blue-50 text-blue-600 border-blue-100",
    };

    return (
        <span
            className={`
                inline-flex
                items-center
                text-xs
                font-medium
                px-3
                py-1.5
                rounded-full
                border
                ${variants[variant] || variants.indigo}
            `}
        >
            {children}
        </span>
    );
};

// ============================================================
// DATE FORMATTER
// ============================================================

const formatDate = (date) => {
    if (!date) return "-";

    try {
        return new Date(date).toLocaleDateString(
            "en-US",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    } catch {
        return "-";
    }
};


// ============================================================
// SALARY FORMATTER
// ============================================================

const getSalaryText = (job) => {

    const min = Number(job?.salaryMin || 0);
    const max = Number(job?.salaryMax || 0);

    const currency = job?.salaryCurrency || "INR";

    if (!min && !max) {
        return "Salary not disclosed";
    }

    const formatter = new Intl.NumberFormat("en-IN");

    if (min && max) {
        return `${currency} ${formatter.format(min)} - ${formatter.format(max)}`;
    }

    if (min) {
        return `${currency} ${formatter.format(min)}+`;
    }

    return `${currency} ${formatter.format(max)}`;
};


// ============================================================
// DEADLINE CHECK
// ============================================================

const isDeadlinePassed = (deadline) => {

    if (!deadline) return false;

    return new Date(deadline) < new Date();
};


// ============================================================
// JOB CARD
// ============================================================

const JobCard = ({
    job,
    isApplied = false,
    applicationStatus = null,
    appliedAt = null,
    onClick,
}) => {

    const formatDate = (date) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "-";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };


    const getSalary = () => {
        const min = Number(job.salaryMin) || 0;
        const max = Number(job.salaryMax) || 0;

        if (!min && !max) {
            return "Salary not disclosed";
        }

        const currency = job.salaryCurrency || "INR";

        const formatter = new Intl.NumberFormat("en-IN");

        if (min && max) {
            return `${currency} ${formatter.format(min)} - ${formatter.format(max)}`;
        }

        if (min) {
            return `${currency} ${formatter.format(min)}+`;
        }

        return `${currency} ${formatter.format(max)}`;
    };


    const status = applicationStatus?.toLowerCase();


    return (
        <article
            onClick={onClick}
            className="
                p-6
                md:p-7
                cursor-pointer
                bg-white
                hover:bg-gray-50
                transition
            "
        >

            {/* =================================================
                TOP
            ================================================= */}

            <div className="
                flex
                flex-col
                md:flex-row
                gap-5
            ">

                {/* =================================================
                    LOGO
                ================================================= */}

                <div className="
                    w-16
                    h-16
                    rounded-xl
                    border
                    border-gray-200
                    bg-gray-50
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                    shrink-0
                ">
                    {job.companyLogo ? (
                        <img
                            src={job.companyLogo}
                            alt={job.company || "Company"}
                            className="
                                w-full
                                h-full
                                object-contain
                                p-2
                            "
                        />
                    ) : (
                        <Building2
                            size={28}
                            className="text-gray-400"
                        />
                    )}
                </div>


                {/* =================================================
                    MAIN
                ================================================= */}

                <div className="flex-1 min-w-0">

                    {/* =================================================
                        BADGES
                    ================================================= */}

                    <div className="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                        mb-2
                    ">

                        {job.verified && (
                            <span className="
                                inline-flex
                                items-center
                                gap-1
                                px-2.5
                                py-1
                                rounded-full
                                bg-emerald-50
                                text-emerald-600
                                border
                                border-emerald-100
                                text-xs
                                font-semibold
                            ">
                                <ShieldCheck size={12} />
                                Verified
                            </span>
                        )}


                        {job.featured && (
                            <span className="
                                px-2.5
                                py-1
                                rounded-full
                                bg-yellow-50
                                text-yellow-600
                                border
                                border-yellow-100
                                text-xs
                                font-semibold
                            ">
                                ⭐ Featured
                            </span>
                        )}


                        {job.category && (
                            <span className="
                                px-2.5
                                py-1
                                rounded-full
                                bg-indigo-50
                                text-indigo-600
                                border
                                border-indigo-100
                                text-xs
                                font-semibold
                            ">
                                {job.category}
                            </span>
                        )}


                        {isApplied && (
                            <span
                                className={`
                                    px-2.5
                                    py-1
                                    rounded-full
                                    text-xs
                                    font-semibold

                                    ${
                                        status === "rejected"
                                            ? "bg-red-50 text-red-600 border border-red-100"
                                            : status === "accepted"
                                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                                : "bg-blue-50 text-blue-600 border border-blue-100"
                                    }
                                `}
                            >
                                {applicationStatus || "Applied"}
                            </span>
                        )}

                    </div>


                    {/* =================================================
                        TITLE
                    ================================================= */}

                    <h3 className="
                        text-xl
                        md:text-2xl
                        font-bold
                        text-gray-800
                        line-clamp-2
                    ">
                        {job.title}
                    </h3>


                    {/* =================================================
                        COMPANY
                    ================================================= */}

                    <p className="
                        text-indigo-600
                        font-semibold
                        mt-1
                    ">
                        {job.company}
                    </p>


                    {/* =================================================
                        BASIC INFO
                    ================================================= */}

                    <div className="
                        flex
                        flex-wrap
                        gap-x-5
                        gap-y-2
                        mt-4
                        text-sm
                        text-gray-500
                    ">

                        {job.location && (
                            <span className="flex items-center gap-1.5">
                                <MapPin size={14} />
                                {job.location}
                            </span>
                        )}


                        {job.employmentType && (
                            <span className="flex items-center gap-1.5">
                                <Briefcase size={14} />
                                {job.employmentType}
                            </span>
                        )}


                        {job.workMode && (
                            <span className="flex items-center gap-1.5">
                                <Globe size={14} />
                                {job.workMode}
                            </span>
                        )}


                        {job.experienceLevel && (
                            <span className="flex items-center gap-1.5">
                                <Award size={14} />
                                {job.experienceLevel}
                            </span>
                        )}


                        {job.openings && (
                            <span className="flex items-center gap-1.5">
                                <Users size={14} />
                                {job.openings} Openings
                            </span>
                        )}

                    </div>


                    {/* =================================================
                        INTERNSHIP / WORK DETAILS
                    ================================================= */}

                    <div className="
                        flex
                        flex-wrap
                        gap-2
                        mt-4
                    ">

                        {/* INTERNSHIP DURATION */}

                        {Number(job.internshipDuration) > 0 && (
                            <span className="
                                inline-flex
                                items-center
                                gap-1.5
                                px-3
                                py-1.5
                                rounded-lg
                                bg-indigo-50
                                text-indigo-600
                                border
                                border-indigo-100
                                text-xs
                                font-medium
                            ">
                                <Clock size={14} />

                                <span className="text-gray-500">
                                    Duration:
                                </span>

                                <span className="font-semibold">
                                    {job.internshipDuration}{" "}
                                    {job.internshipDurationUnit || "Months"}
                                </span>
                            </span>
                        )}


                        {/* WORKING HOURS PER DAY */}

                        {Number(job.workingHoursPerDay) > 0 && (
                            <span className="
                                inline-flex
                                items-center
                                gap-1.5
                                px-3
                                py-1.5
                                rounded-lg
                                bg-blue-50
                                text-blue-600
                                border
                                border-blue-100
                                text-xs
                                font-medium
                            ">
                                <Clock size={14} />

                                <span className="text-gray-500">
                                    Hours:
                                </span>

                                <span className="font-semibold">
                                    {job.workingHoursPerDay} hrs/day
                                </span>
                            </span>
                        )}


                        {/* WORKING DAYS PER WEEK */}

                        {Number(job.workingDaysPerWeek) > 0 && (
                            <span className="
                                inline-flex
                                items-center
                                gap-1.5
                                px-3
                                py-1.5
                                rounded-lg
                                bg-purple-50
                                text-purple-600
                                border
                                border-purple-100
                                text-xs
                                font-medium
                            ">
                                <Calendar size={14} />

                                <span className="text-gray-500">
                                    Days:
                                </span>

                                <span className="font-semibold">
                                    {job.workingDaysPerWeek} days/week
                                </span>
                            </span>
                        )}

                    </div>

                </div>

            </div>


            {/* =================================================
                TAGS / SKILLS
            ================================================= */}

            {(
                (job.skills?.length > 0) ||
                (job.tags?.length > 0)
            ) && (

                <div className="
                    mt-5
                    flex
                    flex-wrap
                    gap-2
                ">

                    {job.skills?.slice(0, 6).map(
                        (skill, index) => (
                            <TagPill
                                key={`skill-${index}`}
                                variant="blue"
                            >
                                {skill}
                            </TagPill>
                        )
                    )}


                    {job.tags?.slice(0, 4).map(
                        (tag, index) => (
                            <TagPill
                                key={`tag-${index}`}
                                variant="purple"
                            >
                                <Tag
                                    size={11}
                                    className="mr-1"
                                />

                                {tag}
                            </TagPill>
                        )
                    )}

                </div>
            )}


            {/* =================================================
                BOTTOM
            ================================================= */}

            <div className="
                mt-6
                pt-5
                border-t
                border-gray-100
                flex
                flex-col
                sm:flex-row
                sm:items-center
                justify-between
                gap-4
            ">

                <div>

                    {/* SALARY */}

                    <div className="
                        flex
                        items-center
                        gap-2
                        text-gray-800
                        font-bold
                    ">
                        <Wallet
                            size={18}
                            className="text-indigo-600"
                        />

                        {getSalary()}
                    </div>


                    {/* DEADLINE / APPLIED */}

                    <div className="
                        flex
                        flex-wrap
                        gap-x-5
                        gap-y-1
                        mt-1
                    ">

                        <p className="
                            text-xs
                            text-gray-400
                        ">
                            Deadline:{" "}

                            <span className="text-gray-600">
                                {formatDate(
                                    job.applicationDeadline
                                )}
                            </span>
                        </p>


                        {appliedAt && (
                            <p className="
                                text-xs
                                text-gray-400
                            ">
                                Applied:{" "}

                                <span className="text-gray-600">
                                    {formatDate(appliedAt)}
                                </span>
                            </p>
                        )}

                    </div>

                </div>


                {/* VIEW JOB BUTTON */}

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onClick();
                    }}
                    className="
                        btn
                        btn-sm
                        bg-indigo-600
                        hover:bg-indigo-700
                        text-white
                        border-none
                        px-6
                    "
                >
                    View Job

                    <ExternalLink size={15} />
                </button>

            </div>

        </article>
    );
};


// ============================================================
// ALL JOBS VIEW
// ============================================================

const AllJobsView = () => {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [appliedJobIds, setAppliedJobIds] =
        useState(new Set());

    const [loading, setLoading] =
        useState(true);

    const [loadingApplications, setLoadingApplications] =
        useState(true);

    const [error, setError] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);


    // ==========================================================
    // FETCH JOBS
    // ==========================================================

    const fetchJobs = useCallback(
        async (currentPage = 1) => {

            try {

                setLoading(true);
                setError("");

                const response =
                    await axiosClient.get(
                        `/job/getalljobs?page=${currentPage}&limit=10`
                    );

                const data = response.data;

                const fetchedJobs =
                    data.jobs || [];

                setJobs(fetchedJobs);

                setTotalPages(
                    data.totalPages || 1
                );

            } catch (error) {

                console.error(
                    "Fetch Jobs Error:",
                    error
                );

                setError(
                    error.response?.data?.error ||
                    error.response?.data?.message ||
                    "Failed to load jobs"
                );

            } finally {

                setLoading(false);

            }

        },
        []
    );


    // ==========================================================
    // FETCH APPLICATIONS
    // ==========================================================

    const fetchAppliedJobs =
        useCallback(async () => {

            try {

                setLoadingApplications(true);

                const response =
                    await axiosClient.get(
                        "/job/application/applied"
                    );

                const applications =
                    response.data?.applications ||
                    response.data?.data ||
                    [];

                const ids = new Set();

                applications.forEach(
                    (application) => {

                        const job =
                            application.job ||
                            application.jobId;

                        const jobId =
                            typeof job === "object"
                                ? job?._id
                                : job;

                        if (jobId) {
                            ids.add(jobId);
                        }

                    }
                );

                setAppliedJobIds(ids);

            } catch (error) {

                console.error(
                    "Fetch Applied Jobs Error:",
                    error
                );

            } finally {

                setLoadingApplications(false);

            }

        }, []);


    // ==========================================================
    // INITIAL LOAD
    // ==========================================================

    useEffect(() => {

        fetchJobs(page);

    }, [
        page,
        fetchJobs
    ]);


    useEffect(() => {

        fetchAppliedJobs();

    }, [
        fetchAppliedJobs
    ]);


    // ==========================================================
    // SEARCH
    // ==========================================================

    const filteredJobs =
        jobs.filter((job) => {

            if (!search.trim()) {
                return true;
            }

            const value =
                search
                    .toLowerCase()
                    .trim();

            return (

                job.title
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.company
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.location
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.category
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.employmentType
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.workMode
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.experienceLevel
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.skills?.some(
                    (skill) =>
                        skill
                            ?.toLowerCase()
                            .includes(value)
                )

                ||

                job.tags?.some(
                    (tag) =>
                        tag
                            ?.toLowerCase()
                            .includes(value)
                )

            );

        });


    // ==========================================================
    // LOADING
    // ==========================================================

    if (loading) {

        return (

            <div className="
                flex
                items-center
                justify-center
                py-24
            ">

                <span className="
                    loading
                    loading-spinner
                    loading-lg
                    text-indigo-600
                " />

            </div>

        );

    }


    // ==========================================================
    // ERROR
    // ==========================================================

    if (error) {

        return (

            <div className="
                py-20
                text-center
            ">

                <p className="
                    text-red-500
                    text-sm
                    mb-4
                ">
                    {error}
                </p>

                <button
                    onClick={() =>
                        fetchJobs(page)
                    }
                    className="
                        btn
                        btn-sm
                        bg-indigo-600
                        text-white
                    "
                >

                    <RefreshCw size={14} />

                    Retry

                </button>

            </div>

        );

    }


    return (

        <div className="max-w-5xl mx-auto">

            {/* HEADER */}

            <div className="
                flex
                flex-col
                md:flex-row
                md:items-center
                justify-between
                gap-4
                mb-6
            ">

                <div>

                    <h2 className="
                        text-2xl
                        font-bold
                        text-gray-800
                    ">
                        All Jobs
                    </h2>

                    <p className="
                        text-sm
                        text-gray-400
                        mt-1
                    ">
                        Find your next opportunity
                    </p>

                </div>


                {/* SEARCH */}
<div className="
    relative
    w-full
    md:w-80
">
    <Search
        size={17}
        className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-gray-400
        "
    />

    <input
        value={search}
        onChange={(e) => {
            setSearch(e.target.value);
        }}
        placeholder="Search jobs, companies, skills..."
        className="
            input
            w-full
            pl-10
            bg-white
            border-gray-200
            text-gray-700
            focus:border-indigo-500
            focus:outline-none
        "
    />
</div>
            </div>


            {/* JOB LIST */}

            <div className="
    bg-white
    border
    border-gray-100
    rounded-2xl
    overflow-hidden
    shadow-sm
">
    {filteredJobs.length === 0 ? (
        <EmptyState
            title="No Jobs"
            message={
                search
                    ? "No jobs match your search."
                    : "There are no jobs available right now."
            }
        />
    ) : (
        <div className="divide-y divide-gray-100">
            {filteredJobs.map((job) => (
                <JobCard
                    key={job._id}
                    job={job}
                    isApplied={appliedJobIds.has(job._id)}
                    onClick={() =>
                        navigate(`/jobs/${job._id}`)
                    }
                />
            ))}
        </div>
    )}
</div>


            {/* PAGINATION */}

            {totalPages > 1 && (

                <div className="
                    flex
                    justify-center
                    items-center
                    gap-4
                    mt-6
                ">

                    <button
                        disabled={page === 1}
                        onClick={() =>
                            setPage(
                                (prev) =>
                                    prev - 1
                            )
                        }
                        className="btn btn-sm"
                    >
                        Previous
                    </button>


                    <span className="
                        text-sm
                        text-gray-500
                    ">
                        Page {page} of {totalPages}
                    </span>


                    <button
                        disabled={
                            page === totalPages
                        }
                        onClick={() =>
                            setPage(
                                (prev) =>
                                    prev + 1
                            )
                        }
                        className="btn btn-sm"
                    >
                        Next
                    </button>

                </div>

            )}

        </div>

    );
};


// ============================================================
// APPLIED JOBS VIEW
// ============================================================

// ============================================================
// APPLIED JOBS VIEW
// ============================================================

const AppliedJobsView = () => {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");


    // =========================================================
    // FETCH APPLICATIONS
    // =========================================================

    const fetchApplications = useCallback(async () => {

    try {

        setLoading(true);
        setError("");

        // 1. Get user's applications
        const applicationResponse = await axiosClient.get(
            "/job/application/applied"
        );

        const applicationData = applicationResponse.data;

        const apps =
            applicationData.applications ||
            applicationData.data ||
            [];

        // 2. Get all jobs
        // This gives us the same complete Job objects
        // that AllJobsView uses.
        const jobsResponse = await axiosClient.get(
            "/job/getalljobs?page=1&limit=1000"
        );

        const jobsData = jobsResponse.data;

        const allJobs =
            jobsData.jobs ||
            [];

        // 3. Create fast lookup map
        const jobsMap = new Map();

        allJobs.forEach((job) => {

            if (job?._id) {
                jobsMap.set(
                    String(job._id),
                    job
                );
            }

        });

        // 4. Merge application + complete job
        const mergedApplications =
            apps
                .map((application) => {

                    const applicationJob =
                        application.job ||
                        application.jobId;

                    const jobId =
                        typeof applicationJob === "object"
                            ? applicationJob?._id
                            : applicationJob;

                    if (!jobId) {
                        return null;
                    }

                    const completeJob =
                        jobsMap.get(
                            String(jobId)
                        );

                    // If complete job is not found,
                    // keep the populated job as fallback.
                    const job =
                        completeJob ||
                        (
                            typeof applicationJob === "object"
                                ? applicationJob
                                : null
                        );

                    if (!job?._id) {
                        return null;
                    }

                    return {
                        ...application,

                        // IMPORTANT:
                        // complete Job object
                        job
                    };

                })
                .filter(Boolean);

        setApplications(
            mergedApplications
        );

    } catch (error) {

        console.error(
            "Fetch Applications Error:",
            error
        );

        setError(
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Failed to load applied jobs"
        );

    } finally {

        setLoading(false);

    }

}, []);


    // =========================================================
    // INITIAL FETCH
    // =========================================================

    useEffect(() => {

        fetchApplications();

    }, [fetchApplications]);


    // =========================================================
    // FILTER
    // =========================================================

    const filteredApplications =
        applications.filter((application) => {

            const job =
                application.job ||
                application.jobId ||
                {};

            if (!job || typeof job !== "object") {
                return false;
            }

            if (!search.trim()) {
                return true;
            }

            const value =
                search
                    .toLowerCase()
                    .trim();

            return (

                job.title
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.company
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.location
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.category
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.employmentType
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.workMode
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.experienceLevel
                    ?.toLowerCase()
                    .includes(value)

                ||

                job.skills?.some((skill) =>
                    skill
                        ?.toLowerCase()
                        .includes(value)
                )

                ||

                job.tags?.some((tag) =>
                    tag
                        ?.toLowerCase()
                        .includes(value)
                )

                ||

                application.status
                    ?.toLowerCase()
                    .includes(value)

            );

        });


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <div className="
                flex
                items-center
                justify-center
                py-24
            ">

                <span className="
                    loading
                    loading-spinner
                    loading-lg
                    text-indigo-600
                " />

            </div>

        );

    }


    // =========================================================
    // ERROR
    // =========================================================

    if (error) {

        return (

            <div className="
                py-20
                text-center
            ">

                <p className="
                    text-red-500
                    text-sm
                    mb-4
                ">
                    {error}
                </p>

                <button
                    onClick={fetchApplications}
                    className="
                        btn
                        btn-sm
                        bg-indigo-600
                        hover:bg-indigo-700
                        text-white
                        border-none
                    "
                >

                    <RefreshCw size={14} />

                    Retry

                </button>

            </div>

        );

    }


    // =========================================================
    // MAIN
    // =========================================================

    return (

        <div className="max-w-5xl mx-auto">


            {/* HEADER */}

            <div className="
                flex
                flex-col
                md:flex-row
                md:items-center
                justify-between
                gap-4
                mb-6
            ">

                <div>

                    <h2 className="
                        text-2xl
                        font-bold
                        text-gray-800
                    ">
                        Applied Jobs
                    </h2>

                    <p className="
                        text-sm
                        text-gray-400
                        mt-1
                    ">
                        Track the jobs you've applied for
                    </p>

                </div>


                {/* SEARCH */}

                <div className="
                    relative
                    w-full
                    md:w-80
                ">

                    <Search
                        size={17}
                        className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-gray-400
                        "
                    />

                    <input
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Search applied jobs..."
                        className="
                            input
                            w-full
                            pl-10
                            bg-white
                            border-gray-200
                            text-gray-700
                            focus:border-indigo-500
                            focus:outline-none
                        "
                    />

                </div>

            </div>


            {/* JOB LIST */}

            <div className="
                bg-white
                border
                border-gray-100
                rounded-2xl
                overflow-hidden
                shadow-sm
            ">

                {filteredApplications.length === 0 ? (

                    <EmptyState
                        title="No Applied Jobs"
                        message={
                            search
                                ? "No applied jobs match your search."
                                : "You haven't applied to any jobs yet."
                        }
                    />

                ) : (

                    <div className="
                        divide-y
                        divide-gray-100
                    ">

                        {filteredApplications.map(
                            (application, index) => {

                                const job =
                                    application.job ||
                                    application.jobId ||
                                    {};

                                if (
                                    !job ||
                                    typeof job !== "object" ||
                                    !job._id
                                ) {
                                    return null;
                                }


                                return (

                                    <JobCard
                                        key={
                                            application._id ||
                                            `${job._id}-${index}`
                                        }

                                        job={job}

                                        isApplied={true}

                                        applicationStatus={
                                            application.status ||
                                            "Applied"
                                        }

                                        appliedAt={
                                            application.createdAt ||
                                            application.appliedAt
                                        }

                                        onClick={() =>
                                            navigate(
                                                `/jobs/${job._id}`
                                            )
                                        }
                                    />

                                );

                            }
                        )}

                    </div>

                )}

            </div>

        </div>

    );

};

// ============================================================
// APPLIED JOB DETAILS
// ============================================================

const AppliedJobDetails = ({
    application,
    onOpenJob
}) => {

    const job =
        application.job ||
        application.jobId ||
        {};


    return (

        <>

            <div className="
                flex
                justify-between
                items-start
                gap-6
                mb-6
            ">

                <div>

                    <h2 className="
                        text-xl
                        font-bold
                        text-gray-800
                    ">
                        {job.title || "Job"}
                    </h2>

                    <p className="
                        text-sm
                        text-indigo-600
                        font-medium
                        mt-1
                    ">
                        {job.company || "-"}
                        {" | "}
                        {job.location || "-"}
                    </p>

                </div>


                <span className="
                    bg-blue-50
                    text-blue-600
                    px-4
                    py-1
                    rounded-full
                    text-xs
                    font-bold
                    border
                    border-blue-100
                ">
                    {application.status || "Applied"}
                </span>

            </div>


            {/* APPLICATION INFO */}

            <div className="
                bg-indigo-50
                p-4
                rounded-lg
                text-xs
                text-indigo-700
                flex
                flex-wrap
                gap-5
                mb-8
            ">

                <span>
                    Applied on:{" "}
                    <strong>
                        {formatDate(
                            application.createdAt ||
                            application.appliedAt
                        )}
                    </strong>
                </span>


                {application.resume && (

                    <span>
                        Resume:{" "}
                        <strong>
                            {typeof application.resume === "string"
                                ? application.resume
                                : application.resume.fileName ||
                                  "Resume"}
                        </strong>
                    </span>

                )}

            </div>


            {/* DESCRIPTION */}

            <div className="space-y-7">

                <div>

                    <h4 className="
                        text-sm
                        font-bold
                        text-gray-700
                        mb-2
                    ">
                        Job Description
                    </h4>

                    <p className="
                        text-sm
                        text-gray-600
                        leading-6
                        whitespace-pre-line
                    ">
                        {job.description ||
                            "No description available."}
                    </p>

                </div>


                {/* JOB INFORMATION */}

                <div>

                    <h4 className="
                        text-sm
                        font-bold
                        text-gray-700
                        mb-3
                    ">
                        Opening Overview
                    </h4>


                    <div className="
                        grid
                        grid-cols-2
                        gap-y-4
                        text-xs
                    ">

                        <div className="text-gray-400">
                            Category
                        </div>

                        <div className="font-medium">
                            {job.category || "-"}
                        </div>


                        <div className="text-gray-400">
                            Employment Type
                        </div>

                        <div className="font-medium">
                            {job.employmentType || "-"}
                        </div>


                        <div className="text-gray-400">
                            Work Mode
                        </div>

                        <div className="font-medium">
                            {job.workMode || "-"}
                        </div>


                        <div className="text-gray-400">
                            Experience
                        </div>

                        <div className="font-medium">
                            {job.experienceLevel || "-"}
                        </div>


                        <div className="text-gray-400">
                            Openings
                        </div>

                        <div className="font-medium">
                            {job.openings || "-"}
                        </div>


                        <div className="text-gray-400">
                            Salary
                        </div>

                        <div className="font-medium">
                            {getSalaryText(job)}
                        </div>


                        <div className="text-gray-400">
                            Application Deadline
                        </div>

                        <div className="font-medium">
                            {formatDate(
                                job.applicationDeadline
                            )}
                        </div>

                    </div>

                </div>


                {/* SKILLS */}

                {job.skills?.length > 0 && (

                    <div>

                        <h4 className="
                            text-sm
                            font-bold
                            text-gray-700
                            mb-3
                        ">
                            Required Skills
                        </h4>

                        <div className="
                            flex
                            flex-wrap
                            gap-2
                        ">

                            {job.skills.map(
                                (skill, index) => (

                                    <span
                                        key={`${skill}-${index}`}
                                        className="
                                            text-xs
                                            px-3
                                            py-1.5
                                            bg-indigo-50
                                            text-indigo-600
                                            rounded-full
                                        "
                                    >
                                        {skill}
                                    </span>

                                )
                            )}

                        </div>

                    </div>

                )}


                <button
                    onClick={onOpenJob}
                    className="
                        btn
                        bg-indigo-600
                        hover:bg-indigo-700
                        text-white
                        border-none
                    "
                >

                    View Job Details

                    <ChevronRight size={16} />

                </button>

            </div>

        </>

    );
};


// ============================================================
// PROFILE VIEW
// ============================================================

const ProfileView = () => (
    <div className="relative max-w-5xl mx-auto">

        {/* ================= BLURRED JOB PROFILE ================= */}
        <div className="
            bg-white
            border
            rounded-xl
            p-10
            shadow-sm
            blur-[5px]
            select-none
            pointer-events-none
        ">

            <h3 className="
                text-2xl
                font-bold
                text-gray-800
                mb-8
                border-b
                pb-4
            ">
                Job Profile
            </h3>

            <div className="space-y-6">

                <div className="grid grid-cols-3 py-2">
                    <span className="text-gray-400 text-sm">
                        Full Name:
                    </span>

                    <span className="
                        col-span-2
                        text-sm
                        font-semibold
                        text-gray-700
                    ">
                        Saket Kumar
                    </span>
                </div>

                <div className="grid grid-cols-3 py-2">
                    <span className="text-gray-400 text-sm">
                        Date of Birth:
                    </span>

                    <span className="
                        col-span-2
                        text-sm
                        font-semibold
                        text-gray-700
                    ">
                        20 September, 2003
                    </span>
                </div>

                <div className="
                    grid
                    grid-cols-3
                    py-2
                    border-b
                    pb-6
                ">
                    <span className="text-gray-400 text-sm">
                        Current College:
                    </span>

                    <span className="
                        col-span-2
                        text-sm
                        font-semibold
                        text-indigo-600
                        flex
                        items-center
                        gap-2
                    ">
                        Lalit Narayan Mishra Institute, Patna

                        <Edit2
                            size={12}
                            className="cursor-pointer"
                        />
                    </span>
                </div>

                <div className="pt-6">

                    <div className="
                        flex
                        justify-between
                        items-center
                        mb-4
                    ">
                        <h4 className="
                            font-bold
                            text-gray-800
                        ">
                            Summary
                        </h4>

                        <button className="
                            bg-indigo-700
                            text-white
                            px-5
                            py-1.5
                            rounded-full
                            text-xs
                            font-bold
                            flex
                            items-center
                            gap-1
                        ">
                            <Plus size={14} />
                            Add new
                        </button>
                    </div>

                    <p className="
                        text-sm
                        text-gray-400
                        italic
                    ">
                        You have not added a profile summary yet.
                    </p>

                </div>

            </div>
        </div>

        {/* ================= COMING SOON OVERLAY ================= */}
        <div className="
            absolute
            inset-0
            z-20
            flex
            items-center
            justify-center
            rounded-xl
            bg-black/35
            backdrop-blur-[2px]
        ">

            <div className="text-center px-6">

                <div className="
                    inline-flex
                    items-center
                    px-4
                    py-2
                    mb-4
                    rounded-full
                    bg-black/60
                    border
                    border-white/20
                    text-white
                    text-[11px]
                    font-bold
                    tracking-[3px]
                ">
                    JOB PROFILE
                </div>

                <h2 className="
                    text-4xl
                    md:text-5xl
                    font-extrabold
                    text-white
                    drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]
                ">
                    Coming Soon
                </h2>

                <p className="
                    mt-3
                    text-sm
                    md:text-base
                    text-white/75
                    max-w-md
                    mx-auto
                    leading-relaxed
                ">
                    Job profile management is currently under development.
                    You will soon be able to manage your professional
                    information here.
                </p>

            </div>

        </div>

    </div>
);


// ============================================================
// MAIN JOBS COMPONENT
// ============================================================

function Jobs() {

    const [activeTab, setActiveTab] =
        useState("allJobs");


    return (

        <div className="
            min-h-screen
            flex
            flex-col
            bg-[#F9FAFB]
        ">

            <Header2 />


            <div className="
                flex
                flex-1
                min-h-0
            ">

                {/* SIDEBAR */}

                <aside className="
                    w-20
                    bg-white
                    border-r
                    flex
                    flex-col
                    items-center
                    py-6
                    shadow-sm
                    z-20
                    shrink-0
                ">

                    <SidebarItem
                        icon={Home}
                        label="All Jobs"
                        active={
                            activeTab === "allJobs"
                        }
                        onClick={() =>
                            setActiveTab("allJobs")
                        }
                    />


                    <SidebarItem
                        icon={Briefcase}
                        label="Applied Jobs"
                        active={
                            activeTab === "appliedJobs"
                        }
                        onClick={() =>
                            setActiveTab("appliedJobs")
                        }
                    />


                    <SidebarItem
                        icon={User}
                        label="Job Profile"
                        active={
                            activeTab === "profile"
                        }
                        onClick={() =>
                            setActiveTab("profile")
                        }
                    />


                    <SidebarItem
                        icon={Calendar}
                        label="Interviews"
                        active={
                            activeTab === "interviews"
                        }
                        onClick={() =>
                            setActiveTab("interviews")
                        }
                    />


                    <SidebarItem
                        icon={FileText}
                        label="Assessments"
                        active={
                            activeTab === "assessments"
                        }
                        onClick={() =>
                            setActiveTab("assessments")
                        }
                    />


                    <SidebarItem
                        icon={Rocket}
                        label="Referrals"
                        active={
                            activeTab === "referrals"
                        }
                        onClick={() =>
                            setActiveTab("referrals")
                        }
                    />

                </aside>


                {/* CONTENT */}

                <div className="
                    flex-1
                    flex
                    flex-col
                    min-w-0
                ">

                    <main className="
                        flex-1
                        overflow-y-auto
                        p-6
                        md:p-10
                        bg-[#F9FAFB]
                    ">

                        {activeTab === "allJobs" && (
                            <AllJobsView />
                        )}


                        {activeTab === "appliedJobs" && (
                            <AppliedJobsView />
                        )}


                        {activeTab === "profile" && (
                            <ProfileView />
                        )}


                        {activeTab === "interviews" && (

                            <EmptyState
                                title="Interviews"
                                message="
                                    Your upcoming interviews will appear here.
                                "
                            />

                        )}


                        {activeTab === "assessments" && (

                            <EmptyState
                                title="Assessments"
                                message="
                                    Your job assessments will appear here.
                                "
                            />

                        )}


                        {activeTab === "referrals" && (

                            <EmptyState
                                title="Referrals"
                                message="
                                    Your referrals will appear here.
                                "
                            />

                        )}

                    </main>

                </div>

            </div>


            <Footer2 />

        </div>

    );
}


export default Jobs;