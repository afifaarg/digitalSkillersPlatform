// components/SignupSection.js
import React from "react";
import { Row, Col, Card, Button } from "antd";
import {
  FileTextOutlined,
  TeamOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";

const SignupSection = () => {
  return (
    <section
      id="signup"
      class="py-12 my-4 bg-gray-200 shadow-lg w-4/5 mx-auto rounded-xl"
    >
      <div class="mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of freelancers and employers finding success with
            DigitalSkillers.
          </p>
        </div>

        <div class="flex flex-col md:flex-row gap-6 justify-center">
          <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 w-full max-w-md">
            <div class="flex flex-col h-full">
              <div class="mb-6 flex items-center gap-4">
                <div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <svg
                    class="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900">For Freelancers</h3>
              </div>
              <p class="text-gray-500 mb-8 leading-relaxed">
                Showcase your skills to our global network and find projects
                that match your expertise.
              </p>
              <Button
                type="primary"
                class="mt-auto px-5 py-3 bg-primary hover:shadow-2xl text-white rounded-xl font-bold text-center transition duration-200"
              >
                <NavLink
                  to="/login"
                  class="inline-flex items-center text-primary hover:text-secondary font-medium transition duration-200"
                >
                  Prendre votre premier projet
                </NavLink>
              </Button>
            </div>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 w-full max-w-md">
            <div class="flex flex-col h-full">
              <div class="mb-6 flex items-center gap-4">
                <div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <svg
                    class="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900">For Employers</h3>
              </div>
              <p class="text-gray-500 mb-8 leading-relaxed">
                Access our vetted talent pool and find the perfect match for
                your business needs.
              </p>
              <Button
                type="primary"
                class="mt-auto  px-5 py-3 bg-primary hover:shadow-2xl text-white rounded-xl font-bold text-center transition duration-200"
              >
                <NavLink
                  to="/login"
                  class="inline-flex items-center text-primary hover:text-secondary font-medium transition duration-200"
                >
                  Poster un offre
                </NavLink>
              </Button>
            </div>
          </div>
        </div>

        {/* <div class="text-center mt-12">
          <p class="text-gray-500 mb-3">Already have an account?</p>
          <NavLink
            to="/login"
            class="inline-flex items-center text-primary hover:text-secondary font-medium transition duration-200"
          >
            Sign In
            <svg
              class="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </NavLink>
        </div> */}
      </div>
    </section>
  );
};

export default SignupSection;
