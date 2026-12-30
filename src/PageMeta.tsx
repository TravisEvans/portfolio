import { useEffect } from "react";

// Sets the tab title per route. index.html keeps a static <title>, description and
// Open Graph tags so link previews work without JS.
interface PageMetaProps {
	title: string;
	noindex?: boolean;
}

const PageMeta = ({ title, noindex }: PageMetaProps) => {
	useEffect(() => {
		document.title = title === "Travis Evans" ? title : `${title} · Travis Evans`;
	}, [title]);

	// React 19 hoists <meta> rendered in the tree into <head>.
	return noindex ? <meta name="robots" content="noindex" /> : null;
};

export default PageMeta;
