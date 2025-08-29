import type { userSubMenuProps } from "../../../Type/Users/userType";
import type { userFormData } from "./CreateEditUser";
import {
  RenderButtonChildren,
  RenderCheckBox,
} from "../../../helper/HelperComponents/HelperComponent";
import { useDispatch } from "react-redux";
import { setUserSubMenu } from "../../../store/action";
import { IoMdArrowBack } from "react-icons/io";
import { useInView } from "react-intersection-observer";
import { userConstants } from "../../../helper/HelperFunction/Users/userFunction";

const TermsAndConditions = ({
  control,
  watch,
  errors,
}: userSubMenuProps<userFormData>) => {
  const dispatch = useDispatch();

  const isAgreed = watch("termsAndConditions.isAgreed");

  const { ref: bottomRef, inView } = useInView({
    threshold: 1.0,
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mb-4">
        Terms & Conditions
      </h2>

      <p className="text-sm mb-3">
        Please scroll to the bottom to enable the agreement checkbox.
      </p>

      <div className="h-72 overflow-y-auto rounded-xl border border-blue-200 bg-white shadow-sm p-4 space-y-4">
        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            1. Introduction
          </h3>
          <p className="">
            By using this application, you agree to the following terms and
            conditions. These terms govern your access to and use of the
            application’s features, including account creation, document
            uploads, and data processing.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            2. User Responsibilities
          </h3>
          <ul className="list-disc pl-6  space-y-1">
            <li>
              Provide accurate, complete, and current information in all form
              sections.
            </li>
            <li>
              Upload documents that you are authorized to share and that are
              clear, legible, and correct.
            </li>
            <li>
              Refrain from uploading malicious, unlawful, or copyrighted content
              without permission.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            3. Document Uploads
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Supported files include images (JPG/PNG) and PDF as specified in
              the form.
            </li>
            <li>
              File size limits may apply. Files exceeding limits will be
              rejected.
            </li>
            <li>
              You acknowledge that uploaded documents may be processed for
              verification and stored according to our data policy.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            4. Privacy & Data Usage
          </h3>
          <p>
            We collect and process personal data solely for onboarding and
            verification. We will not sell your data. Access is restricted to
            authorized personnel, and data is retained only as required by
            policy and applicable law.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            5. Accuracy & Verification
          </h3>
          <p>
            You are responsible for the accuracy of all submitted information.
            Inaccurate or misleading information may result in delays or
            rejection. We reserve the right to request additional verification
            documents.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            6. Limitations of Liability
          </h3>
          <p>
            The application is provided “as is.” To the maximum extent permitted
            by law, we disclaim all warranties and are not liable for indirect
            or consequential damages arising from your use of the service.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            7. Changes to Terms
          </h3>
          <p>
            We may update these terms from time to time. Continued use after
            changes constitutes acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            8. Contact
          </h3>
          <p>
            For questions about these terms or your data, contact support via
            the help section in the app.
          </p>
        </section>

        <p>
          By checking the box below, you confirm that you have read, understood,
          and agree to these Terms & Conditions.
        </p>

        <div ref={bottomRef} />
      </div>

      <div className="mt-4 flex items-start gap-3">
        <RenderCheckBox<userFormData>
          label={
            inView
              ? "I have read and agree to the Terms & Conditions"
              : "Scroll to the bottom to enable"
          }
          name="termsAndConditions.isAgreed"
          control={control}
          disabled={!inView}
          errors={errors?.termsAndConditions?.isAgreed?.message }
        />
      </div>
   

      <div className="mt-6 flex items-center gap-4">
        <RenderButtonChildren
          onClick={() => dispatch(setUserSubMenu(userConstants.DOCUMENT_UPLOAD))}
          className="flex-center gap-3 text-base md:text-lg bg-blue-100 text-blue-700 rounded-2xl px-4 py-2 transition hover:bg-blue-200 hover:scale-105"
          type="button"
        >
          <IoMdArrowBack />
          <span>Previous</span>
        </RenderButtonChildren>

        <button
          type="submit"
          className={`px-5 py-2 rounded-2xl text-white transition bg-blue-600 hover:bg-blue-700 hover:scale-105`}
          title={
            !isAgreed ? "Scroll through and agree to proceed" : "Submit form"
          }
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default TermsAndConditions;
