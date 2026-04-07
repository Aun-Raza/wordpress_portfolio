import { useBlockProps, RichText } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';

const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M4 21V3h14v18H4Zm2-2h10V5H6v14Zm2-2h2v-2H8v2Zm0-4h2v-2H8v2Zm0-4h2V9H8v2Zm4 8h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V9h-2v2Z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 7a2.5 2.5 0 0 1 0 4.5Z" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 6H5v12h14V8Z" />
  </svg>
);

function updateRow(rows, index, patch) {
  return rows.map((row, i) => (i === index ? { ...row, ...patch } : row));
}

export default function Edit(props) {
  const { attributes, setAttributes } = props;
  const blockProps = useBlockProps({ className: 'credentials-wrapper' });

  const rows = attributes.rows || [];

  const addRow = () => {
    setAttributes({
      rows: [
        ...rows,
        {
          jobTitle: '',
          fullTime: '',
          name: '',
          location: '',
          duration: '',
        },
      ],
    });
  };

  const removeRow = (index) => {
    setAttributes({
      rows: rows.filter((_, i) => i !== index),
    });
  };

  return (
    <div {...blockProps} style={{ padding: '10px' }}>
      <div className="credentials">
        {rows.length ? (
          rows.map((row, index) => (
            <div
              key={index}
              className="credentials__row"
              style={{ position: 'relative' }}
            >
              <div className="credentials__left-flex">
                <RichText
                  tagName="div"
                  className="credentials__job-title"
                  value={row.jobTitle}
                  onChange={(v) =>
                    setAttributes({
                      rows: updateRow(rows, index, { jobTitle: v }),
                    })
                  }
                  placeholder="Job Title"
                  allowedFormats={[]} // Prevents bold/italics from breaking your PHP esc_html()
                />

                <RichText
                  tagName="div"
                  className="credentials__badge"
                  value={row.fullTime}
                  onChange={(v) =>
                    setAttributes({
                      rows: updateRow(rows, index, { fullTime: v }),
                    })
                  }
                  placeholder="Full Time"
                  allowedFormats={[]}
                />
              </div>

              <div className="credentials__right-flex">
                <div className="credentials__cell credentials__company">
                  <span className="credentials__icon" aria-hidden="true">
                    <BuildingIcon />
                  </span>
                  <RichText
                    tagName="span"
                    className="credentials__text"
                    value={row.name}
                    onChange={(v) =>
                      setAttributes({
                        rows: updateRow(rows, index, { name: v }),
                      })
                    }
                    placeholder="Company Name"
                    allowedFormats={[]}
                  />
                </div>

                <div className="credentials__cell credentials__location">
                  <span className="credentials__icon" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <RichText
                    tagName="span"
                    className="credentials__text"
                    value={row.location}
                    onChange={(v) =>
                      setAttributes({
                        rows: updateRow(rows, index, { location: v }),
                      })
                    }
                    placeholder="Location"
                    allowedFormats={[]}
                  />
                </div>

                <div className="credentials__cell credentials__duration">
                  <span className="credentials__icon" aria-hidden="true">
                    <CalendarIcon />
                  </span>
                  <RichText
                    tagName="span"
                    className="credentials__text"
                    value={row.duration}
                    onChange={(v) =>
                      setAttributes({
                        rows: updateRow(rows, index, { duration: v }),
                      })
                    }
                    placeholder="Date Range"
                    allowedFormats={[]}
                  />
                </div>
              </div>
              {/* Editor-only remove button */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  isDestructive
                  variant="secondary"
                  onClick={() => removeRow(index)}
                  style={{ textDecoration: 'none', fontSize: '12px' }}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', padding: '20px' }}>
            No credentials added yet.
          </p>
        )}
      </div>

      {/* Editor-only add row button */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <Button variant="secondary" onClick={addRow}>
          + Add Credential Row
        </Button>
      </div>
    </div>
  );
}
