"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client/react";
import { useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PARSE_RESUME,
  CREATE_PROFILE,
  CREATE_PREFERENCES,
} from "@/lib/graphql/mutations";

interface ParsedResume {
  name: string;
  email: string;
  phone?: string;
  skills: string[];
  experience: number;
  education: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  summary: string;
  resumeText: string;
}

interface ProfileFormData {
  name: string;
  email: string;
  skills: string;
}

interface PreferencesFormData {
  locations: string;
  minSalary: string;
  maxSalary: string;
  workModes: string[];
  jobTypes: string[];
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedResume | null>(null);
  const [userId] = useState("temp-user-123"); // In production, get from auth
  const [resumeUrl, setResumeUrl] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    setValue,
  } = useForm<ProfileFormData>();
  const {
    register: registerPreferences,
    handleSubmit: handlePreferencesSubmit,
  } = useForm<PreferencesFormData>();

  const [parseResume] = useMutation(PARSE_RESUME);
  const [createProfile] = useMutation(CREATE_PROFILE);
  const [createPreferences] = useMutation(CREATE_PREFERENCES);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        return;
      }
      if (
        ![
          "application/pdf",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(selectedFile.type)
      ) {
        setError("Only PDF and DOCX files are supported");
        return;
      }
      setFile(selectedFile);
      setError("");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      if (droppedFile.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        return;
      }
      if (
        ![
          "application/pdf",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(droppedFile.type)
      ) {
        setError("Only PDF and DOCX files are supported");
        return;
      }
      setFile(droppedFile);
      setError("");
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleResumeUpload = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result?.toString().split(",")[1];
        if (!base64) {
          setError("Failed to read file");
          setIsLoading(false);
          return;
        }

        try {
          const { data } = await parseResume({
            variables: {
              input: {
                fileName: file.name,
                fileContent: base64,
                mimeType: file.type,
              },
            },
          });

          const parsed: ParsedResume = JSON.parse(
            (data as Record<string, unknown>).parseResume as string,
          );
          setParsedData(parsed);
          setResumeUrl(`/uploads/${file.name}`);
          setValue("name", parsed.name);
          setValue("email", parsed.email);
          setValue("skills", parsed.skills.join(", "));
          setStep(3);
        } catch (err) {
          setError("Failed to parse resume. Please try again.");
          console.error(err);
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("Failed to upload resume");
      setIsLoading(false);
    }
  };

  const handleProfileSubmitForm = async (data: ProfileFormData) => {
    if (!parsedData) return;

    setIsLoading(true);
    setError("");

    try {
      await createProfile({
        variables: {
          input: {
            userId,
            resumeUrl,
            resumeText: parsedData.resumeText,
            summary: parsedData.summary,
            skills: data.skills.split(",").map((s) => s.trim()),
            experience: parsedData.experience,
            education: parsedData.education,
          },
        },
      });

      setStep(4);
    } catch (err) {
      setError("Failed to create profile");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreferencesSubmitForm = async (data: PreferencesFormData) => {
    setIsLoading(true);
    setError("");

    try {
      await createPreferences({
        variables: {
          input: {
            userId,
            locations: data.locations.split(",").map((l) => l.trim()),
            workModes: data.workModes,
            minSalary: data.minSalary ? parseInt(data.minSalary) : undefined,
            maxSalary: data.maxSalary ? parseInt(data.maxSalary) : undefined,
            jobTypes: data.jobTypes,
            industries: [],
            enabledPortals: ["linkedin", "naukri", "indeed"],
            dailyApplicationCap: 10,
          },
        },
      });

      setStep(5);
    } catch (err) {
      setError("Failed to save preferences");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Welcome to AutoApply AI</CardTitle>
              <CardDescription>
                Let's get you set up in 5 simple steps. We'll help you land your
                dream job with AI-powered applications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-medium">Upload Resume</h3>
                    <p className="text-sm text-gray-500">
                      We'll extract your information automatically
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-medium">Complete Profile</h3>
                    <p className="text-sm text-gray-500">
                      Review and update your details
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-medium">Set Preferences</h3>
                    <p className="text-sm text-gray-500">
                      Tell us what you're looking for
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-semibold">
                    4
                  </div>
                  <div>
                    <h3 className="font-medium">All Set</h3>
                    <p className="text-sm text-gray-500">
                      Start applying to jobs automatically
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => setStep(2)} className="w-full">
                Get Started
              </Button>
            </CardFooter>
          </Card>
        );

      case 2:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Upload Your Resume</CardTitle>
              <CardDescription>
                Drag and drop your resume or click to browse. Supports PDF and
                DOCX (max 5MB)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx"
                  onChange={handleFileSelect}
                />
                {file ? (
                  <div className="space-y-2">
                    <div className="text-4xl">📄</div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-4xl">📤</div>
                    <p className="font-medium">Drag & drop your resume here</p>
                    <p className="text-sm text-gray-500">or click to browse</p>
                  </div>
                )}
              </div>
              {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                onClick={handleResumeUpload}
                disabled={!file || isLoading}
              >
                {isLoading ? "Processing..." : "Continue"}
              </Button>
            </CardFooter>
          </Card>
        );

      case 3:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Complete Your Profile</CardTitle>
              <CardDescription>
                Review the information we extracted from your resume
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleProfileSubmit(handleProfileSubmitForm)}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    {...registerProfile("name", { required: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    {...registerProfile("email", { required: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="skills">Skills (comma separated)</Label>
                  <Input
                    id="skills"
                    {...registerProfile("skills", { required: true })}
                  />
                </div>
                {parsedData && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium mb-2">Summary</p>
                    <p className="text-sm text-gray-600">
                      {parsedData.summary}
                    </p>
                    <p className="text-sm font-medium mt-4 mb-2">Experience</p>
                    <p className="text-sm text-gray-600">
                      {parsedData.experience} years
                    </p>
                  </div>
                )}
                {error && <p className="text-sm text-red-600">{error}</p>}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(2)}
                >
                  Back
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Continue"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        );

      case 4:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Set Your Preferences</CardTitle>
              <CardDescription>
                Tell us what kind of jobs you're interested in
              </CardDescription>
            </CardHeader>
            <form
              onSubmit={handlePreferencesSubmit(handlePreferencesSubmitForm)}
            >
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="locations">
                    Preferred Locations (comma separated)
                  </Label>
                  <Input
                    id="locations"
                    placeholder="e.g., San Francisco, Remote, New York"
                    {...registerPreferences("locations", { required: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minSalary">Minimum Salary (optional)</Label>
                  <Input
                    id="minSalary"
                    type="number"
                    placeholder="e.g., 80000"
                    {...registerPreferences("minSalary")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxSalary">Maximum Salary (optional)</Label>
                  <Input
                    id="maxSalary"
                    type="number"
                    placeholder="e.g., 150000"
                    {...registerPreferences("maxSalary")}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Work Mode</Label>
                  <div className="flex flex-wrap gap-2">
                    {["remote", "hybrid", "onsite"].map((mode) => (
                      <label key={mode} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          value={mode}
                          {...registerPreferences("workModes")}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm capitalize">{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Job Type</Label>
                  <div className="flex flex-wrap gap-2">
                    {["full-time", "contract", "part-time", "internship"].map(
                      (type) => (
                        <label
                          key={type}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="checkbox"
                            value={type}
                            {...registerPreferences("jobTypes")}
                            className="rounded border-gray-300"
                          />
                          <span className="text-sm capitalize">
                            {type.replace("-", " ")}
                          </span>
                        </label>
                      ),
                    )}
                  </div>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(3)}
                >
                  Back
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Continue"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        );

      case 5:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>All Set!</CardTitle>
              <CardDescription>
                Your profile is ready. We'll start finding and applying to jobs
                that match your preferences.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-xl font-semibold mb-2">
                  Welcome to AutoApply AI
                </h3>
                <p className="text-gray-600 mb-6">
                  Our AI agents will start working on your behalf to find and
                  apply to the best job matches.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                  <h4 className="font-medium text-blue-900 mb-2">
                    What happens next:
                  </h4>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>
                        Scout agents will discover relevant jobs across portals
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Enrichment agents will analyze job matches</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>
                        Application agents will submit tailored applications
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>
                        You'll get real-time updates in your dashboard
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => router.push("/dashboard")}
                className="w-full"
              >
                Go to Dashboard
              </Button>
            </CardFooter>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="mb-8 max-w-2xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Onboarding</h1>
          <div className="text-sm text-gray-600">Step {step} of 5</div>
        </div>
        <div className="mt-4 flex space-x-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${
                s <= step ? "bg-blue-600" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>
      {renderStep()}
    </div>
  );
}
