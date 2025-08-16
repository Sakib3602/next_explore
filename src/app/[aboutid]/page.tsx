/**
 * Dynamic Page Component
 * 
 * This component is used as a dynamic route page in a Next.js application.
 * It renders content based on the dynamic segment in the URL.
 * 
 * Folder Structure:
 * - Place this file in `src/app/[aboutid]/page.tsx`
 * - The `[aboutid]` in the folder name makes this a dynamic route.
 * 
 * Props:
 * - params: An object containing route parameters.
 *   - aboutid (string): The dynamic segment from the URL.
 * 
 * Example:
 * Visiting `/hello` will render:
 *   dynamic hello
 * 
 * Usage:
 * The `params.aboutid` value is logged to the console and displayed on the page.
 */

interface Props {
    params: { aboutid: string };
}

const D = ({ params }: Props) => {
    console.log(params.aboutid);
    return (
        <div>
            dynamic {params.aboutid}
        </div>
    );
};
export default D;
// This component is used to handle dynamic routes in Next.js applications.