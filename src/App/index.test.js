import React from "react";
import renderer from "react-test-renderer";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App, { VersionTopBanner } from "./index";

describe("Main: App", () => {
	it("is defined", () => {
		expect(App).toBeDefined();
	});

	it("renders", () => {
		const app = renderer.create(<App />).toJSON();

		expect(app).toMatchSnapshot();
	});
});

describe("VersionTopBanner:", () => {
	it("is defined", () => {
		expect(VersionTopBanner).toBeDefined();
	});

	it("revalidates latestVersion.json instead of using a cached copy", async () => {
		const originalFetch = global.fetch;

		global.fetch = jest.fn(() =>
			Promise.resolve({
				json: () => Promise.resolve({ latestVersion: "999.0.0" }),
			}),
		);

		render(
			<MemoryRouter>
				<VersionTopBanner />
			</MemoryRouter>,
		);

		expect(await screen.findByText(/999\.0\.0/)).toBeTruthy();
		expect(global.fetch).toHaveBeenCalledWith(
			"https://design.swedbankpay.com/latestVersion.json",
			{ cache: "no-cache" },
		);

		global.fetch = originalFetch;
	});
});
